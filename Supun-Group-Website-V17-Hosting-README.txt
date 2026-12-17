SUPUN GROUP WEBSITE - V17
Release date: 2026-12-08

Production frontend including December-only white snowflake shapes, gentle drifting and rotation, using the visitor's local date.
Respects reduced-motion preferences and uses fewer snowflakes on mobile.

HOSTING UPDATE
1. Back up the current website.
2. Extract the ZIP directly into public_html (or your website document root).
3. Upload assets, images, logos and videos first; upload index.html last.
4. Preserve existing API, server, uploads, database and .env files.
5. Merge the supplied .htaccess with any existing custom API/proxy rules.
6. Clear hosting/CDN/browser caches.
7. Open /release-v17.json to confirm the release.

For an existing Node host, extract into its dist directory and preserve the backend.
For Nginx, configure frontend SPA fallback to index.html and preserve /api proxy.
Admin/API functions require the existing backend. No database migration needed.

Validation: TypeScript and production build passed. Every ZIP file was checked
against dist using SHA256. Hidden .htaccess is included.

