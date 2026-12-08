SUPUN GROUP WEBSITE - V15
Release date: 2026-12-07

This ZIP contains the production frontend files directly at its root.

Included updates:
- Fullscreen hero with larger autoplay video and statistics below the first screen.
- Employees counter updated to 250+.
- New Y-MAC footwear collection, Rodsons factory, AC assembly, CS832 helmet and pan production photos.
- Compact lower-right frosted logo panels; Arcade-specific cyan and slate background.
- Founder references corrected to Mr. Mohamed Fareed.
- United Electricals takeover news article and supplied photograph.
- Removed the requested Careers benefits section.
- Landscape Super Center and Arcade company photographs.
- Smaller company logo cards.
- Compact animated statistics, mobile layouts and consistent navigation.
- Optimized images, video fallback, fast-start video and caching rules.

CPANEL / APACHE UPDATE
1. Back up the existing website.
2. Extract this ZIP into the website document root (usually public_html).
3. Upload assets, images, logos and videos first; upload index.html last.
4. Preserve your existing API, server, uploads, database and .env files.
5. If .htaccess contains custom API/proxy rules, merge the supplied SPA,
   caching and compression rules with your existing configuration.
6. Clear hosting/CDN/browser caches.
7. Open /release-v15.json to confirm the V15 release.

EXISTING NODE HOST
Merge these frontend files into the existing dist directory. Preserve the
backend and its configuration. This is a frontend update; no database
migration is included. Admin/API functions require your existing backend.

NGINX
Configure an SPA fallback to index.html for frontend routes and preserve
the existing /api proxy configuration.

Verification: TypeScript checking and the production build passed.
All ZIP entries were compared with the built files using SHA256.
The adjacent .zip.sha256 file contains the archive checksum.


