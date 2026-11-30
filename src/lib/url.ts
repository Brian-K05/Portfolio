/** Prefix an internal path with the Astro base ("/Portfolio"). */
export const u = (path = '/') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
