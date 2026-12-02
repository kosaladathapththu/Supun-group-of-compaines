SUPUN GROUP WEBSITE V12 - 2 DECEMBER 2026

LATEST CHANGES
About page closing banner now uses the matching Sigiriya photograph, optimized to WebP (175 KB), with desktop/mobile cropping and readable text overlay checked.
Homepage statistics now count from zero when visible and replay after leaving and re-entering view. Totals: 48 Years of Excellence (no plus sign), 14+ Subsidiary Companies, 300+ Employees, 250+ Island-Wide Distributors. Employee total remains 300+ because no replacement number was supplied. Statistics stay compact and reduced-motion visitors see final totals immediately.

Soft blue and green hero background with background grids and dotted patterns removed. Both hero buttons use solid dark brand colours. Sector labels removed from the hero. Consistent navbar dimensions across public pages. Responsive mobile layouts, cleaned Arcade photo fallback, optimized WebP images and separate fast-start mobile/desktop video retained.

APACHE / CPANEL UPLOAD
1. Back up your existing website and custom .htaccess rules.
2. Extract the ZIP locally. Upload its contents directly into public_html; index.html belongs at public_html/index.html, not inside a dist folder.
3. Upload assets, images, logos and videos first. Upload index.html last after all assets have finished.
4. Preserve API, server, uploads, database, .env and custom rewrite/proxy rules. Merge the supplied compression/caching blocks into your existing .htaccess. Replace the whole .htaccess only if you have no custom rules.
5. Clear hosting/CDN cache and refresh the browser. Open /release-v12.json to confirm version V12.
6. Verify mobile navigation, video, count-up figures and direct page links.

EXISTING NODE HOSTING
Merge ZIP contents into the application's dist directory, with index.html at dist/index.html. Preserve the backend, database, uploads and environment. No database migration is required. Configure equivalent compression and caching in your proxy when not using Apache.

NOTES
This package contains the production frontend. Admin/database features require your existing Node API at /api. Nginx needs try_files $uri $uri/ /index.html; for React routes. Older 82 MB hero video and superseded large Arcade PNG files are intentionally excluded; original project files remain. Existing live uploads should be preserved.

VALIDATION
Production build and TypeScript checks passed. Count-up, exact 48 total without plus, replay on scroll and reduced-motion behaviour passed browser checks during development. Every ZIP entry is checked against the final build by SHA256. A checksum file is supplied beside the ZIP. No live deployment is performed.

