type SiteAnalytics = {
  analytics_google?: string;
  analytics_plausible?: string;
};

/**
 * The modern Plausible script does not start tracking until `plausible.init()` is called.
 * This is the stub from Plausible's install snippet: it queues the call until the script loads.
 */
const PLAUSIBLE_INIT_SCRIPT =
  'window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()';

/** `option` is a Plausible script URL, or a site domain when still using the legacy script */
function PlausibleAnalytics({ option }: { option: string }) {
  if (option.startsWith('http') && option.includes('.js')) {
    return (
      <>
        <script async src={option}></script>
        <script dangerouslySetInnerHTML={{ __html: PLAUSIBLE_INIT_SCRIPT }} />
      </>
    );
  }
  /* 2026-11-16: Legacy data-domain configuration */
  /* Can be removed in a year or so */
  return <script defer data-domain={option} src="https://plausible.io/js/plausible.js"></script>;
}

const getGoogleAnalyticsScript = (tag: string) =>
  `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${tag}');`;

export function Analytics({ analytics_google, analytics_plausible }: SiteAnalytics) {
  return (
    <>
      {analytics_plausible && <PlausibleAnalytics option={analytics_plausible} />}
      {analytics_google && (
        <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${analytics_google}`}
          ></script>
          <script
            dangerouslySetInnerHTML={{
              __html: getGoogleAnalyticsScript(analytics_google),
            }}
          />
        </>
      )}
    </>
  );
}
