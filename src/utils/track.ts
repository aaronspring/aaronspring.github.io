// Small self-hosted replacement for GoatCounter's count.js. It sends only the
// page or event, the title and the referrer: nothing is read from the device
// (no screen width) except the visitor's own opt-out.
const ENDPOINT = 'https://aaronspring.goatcounter.com/count';
const OPT_OUT_KEY = 'skipgc'; // same key as count.js, so earlier opt-outs still apply

export const isOptedOut = () => {
  try {
    return localStorage.getItem(OPT_OUT_KEY) === 't';
  } catch {
    return false; // storage unavailable: no choice can have been saved
  }
};

/** Returns false when the browser does not let us save the choice. */
export const setOptedOut = (optOut: boolean) => {
  try {
    if (optOut) localStorage.setItem(OPT_OUT_KEY, 't');
    else localStorage.removeItem(OPT_OUT_KEY);
    return true;
  } catch {
    return false;
  }
};

const send = (params: Record<string, string>) => {
  if (['localhost', '127.0.0.1'].includes(location.hostname) || isOptedOut()) {
    return;
  }
  const rnd = Math.random().toString(36).slice(2, 7); // avoids cached responses
  navigator.sendBeacon(`${ENDPOINT}?${new URLSearchParams({ ...params, rnd })}`);
};

export const track = (path: string, title: string) =>
  send({ p: path, t: title, e: 'true' });

// The #anchor is part of the path so in-page sections (e.g. /#value) show up
// as distinct pages. q carries campaign parameters such as utm_source.
export const countPage = () =>
  send({
    p: location.pathname + location.hash,
    t: document.title,
    r: document.referrer,
    q: location.search,
  });

// Count readers who scroll down to a section, once per page view.
export const trackSeen = (id: string, path: string, title: string) => {
  const section = document.getElementById(id);
  if (!section) return;
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      track(path, title);
    }
  });
  io.observe(section);
};
