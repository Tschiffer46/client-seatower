// Every address the site answers on. scripts/routes.mjs reads this list after
// the build and writes a copy of index.html into each, so a reload or a shared
// link works on plain nginx without any server config. A page that is missing
// here works when clicked to, and 404s when reloaded.
export const ROUTES = ['/', '/om-huset', '/nyheter', '/bilder', '/film', '/kontakt', '/english']

// Addresses of the old WordPress site on One.com (and the first version of
// this one), sent to their new page so bookmarks and search hits keep working.
export const ALIASES: Record<string, string> = {
  '/valkomna': '/',
  '/om': '/om-huset',
  '/information': '/om-huset',
  '/nyhetsarkiv': '/nyheter',
  '/filmer': '/film',
  '/adress-kontakt': '/kontakt',
  '/seatower': '/english',
}
