/** sessionStorage key: the arrival envelope shows once per browser session. */
export const ENVELOPE_KEY = "envelope-opened";

/**
 * Runs in <head> before first paint: decides whether the arrival envelope shows, so it never
 * flashes for guests who already opened it this session. Only the home page has an envelope.
 * Without JavaScript the attribute is never set and the envelope stays hidden.
 */
export const envelopeScript = `try{var o=false;try{o=sessionStorage.getItem(${JSON.stringify(ENVELOPE_KEY)})==="1"}catch(e){}document.documentElement.dataset.envelope=(location.pathname==="/"&&!o)?"closed":"open"}catch(e){}`;
