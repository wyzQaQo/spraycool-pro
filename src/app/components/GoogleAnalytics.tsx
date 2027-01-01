import Script from 'next/script';

/**
 * GA4 tracking for 100mist.com (Measurement ID: G-6VT12XMFHE).
 * Reads the Cloudflare edge cookie `ga_internal` when present and forwards it
 * as `traffic_type` in the gtag config call to filter internal office traffic.
 */
const MID = 'G-6VT12XMFHE';

const INIT = `
(function () {
  var m = document.cookie.match(/(?:^|; )ga_internal=([^;]*)/);
  var tt = m ? decodeURIComponent(m[1]) : '';
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  var cfg = { send_page_view: true };
  if (tt) { cfg.traffic_type = tt; }
  gtag('config', '${MID}', cfg);
})();`;

export default function GoogleAnalytics() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${MID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: INIT }} />
    </>
  );
}
