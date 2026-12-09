import { PassThrough } from "node:stream";

import type { EntryContext, RouterContextProvider } from "react-router";
import { createReadableStreamFromReadable } from "@react-router/node";
import { ServerRouter } from "react-router";
import { isbot } from "isbot";
import type { RenderToPipeableStreamOptions } from "react-dom/server";
import { renderToPipeableStream } from "react-dom/server";
import { loadExtensions } from "./extensions.js";

export const streamTimeout = 5_000;
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});

export default function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  routerContext: EntryContext,
  loadContext: RouterContextProvider,
) {
  // https://httpwg.org/specs/rfc9110.html#HEAD
  if (request.method.toUpperCase() === "HEAD") {
    return new Response(null, {
      status: responseStatusCode,
      headers: responseHeaders,
    });
  }

  console.log("load exts")
  return loadExtensions().then((extensions) => {
    console.log(extensions);
    return new Promise((resolve, reject) => {
      let shellRendered = false;
      let userAgent = request.headers.get("user-agent");

      const isSpaLike =
        routerContext.isSpaMode || import.meta.env.VITE_BUILD_HTML;
      // Ensure requests from bots and SPA Mode renders wait for all content to load before responding
      // https://react.dev/reference/react-dom/server/renderToPipeableStream#waiting-for-all-content-to-load-for-crawlers-and-static-generation
      let readyOption: keyof RenderToPipeableStreamOptions =
        (userAgent && isbot(userAgent)) || isSpaLike
          ? "onAllReady"
          : "onShellReady";

      // Abort the rendering stream after the `streamTimeout` so it has time to
      // flush down the rejected boundaries
      let timeoutId: ReturnType<typeof setTimeout> | undefined = setTimeout(
        () => abort(),
        streamTimeout + 1000,
      );

      const { pipe, abort } = renderToPipeableStream(
        <ServerRouter context={routerContext} url={request.url} />,
        {
          [readyOption]() {
            shellRendered = true;
            const body = new PassThrough({
              final(callback) {
                // Clear the timeout to prevent retaining the closure and memory leak
                clearTimeout(timeoutId);
                timeoutId = undefined;
                callback();
              },
            });
            const stream = createReadableStreamFromReadable(body);

            responseHeaders.set("Content-Type", "text/html");

            pipe(body);

            resolve(
              new Response(stream, {
                headers: responseHeaders,
                status: responseStatusCode,
              }),
            );
          },
          onShellError(error: unknown) {
            console.log("shell err", error);
            reject(error);
          },
          onError(error: unknown) {
            responseStatusCode = 500;
            // Log streaming rendering errors from inside the shell.  Don't log
            // errors encountered during initial shell rendering since they'll
            // reject and get logged in handleDocumentRequest.
            if (shellRendered) {
              console.error(error);
            }
          },
          // To avoid react-router flushing this early, we set the chunk size
          // to undefined so that it waits until we flush the stream ourselves.
          // This ensures that we don't set a suspense fallback prematurely.
          ...(isSpaLike ? { progressiveChunkSize: Infinity } : {}),
        },
      );
    });
  });
}
