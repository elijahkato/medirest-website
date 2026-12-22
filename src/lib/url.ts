// Builds internal links that work both at the domain root (Cloudflare)
// and under a sub-path (GitHub Pages preview: /medirest-website/).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => (path.startsWith('/') ? `${base}${path}` : path);
