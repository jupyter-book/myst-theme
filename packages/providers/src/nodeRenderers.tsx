import React from "react";
import {
  validateRenderers,
  type NodeRenderers,
  type NodeRenderersValidated,
} from "./renderers.js";

const NodeRenderersContext = React.createContext<
  NodeRenderersValidated | undefined
>(undefined);

export function NodeRenderersProvider({
  children,
  renderers,
}: {
  children: React.ReactNode;
  renderers?: NodeRenderers;
}) {
  const validatedRenderers = validateRenderers(renderers);

  return (
    <NodeRenderersContext.Provider value={validatedRenderers}>
      {children}
    </NodeRenderersContext.Provider>
  );
}
export function useNodeRenderersProvider(): NodeRenderersValidated {
  return React.useContext(NodeRenderersContext) ?? {};
}

/**
 * @deprecated use useNodeRenderersProvider
 */
export function useNodeRenderers(): NodeRenderersValidated {
  return React.useContext(NodeRenderersContext) ?? {};
}
