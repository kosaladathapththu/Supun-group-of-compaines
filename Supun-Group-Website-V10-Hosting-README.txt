SUPUN GROUP WEBSITE V10 - 1 DECEMBER 2026

CHANGES
Hero background now spans the entire section, including behind the heading, with more visible blue and green shading, diagonal bands and grid lines.
Added a lightweight CSS hero background with soft blue and green gradients, fine grid lines and architectural outlines. Verified at desktop and mobile widths.
Navbar width, height, padding and logo sizes now match across all public pages. Verified Home, About, Companies and Contact at 390 and 1440 pixels.
Approved desktop hero and default text colors retained. Statistics are compact and fixed at 48+, 14+, 300+, 250+. Redesigned phone/tablet home layouts, side-by-side actions, compact four-column statistics, two-column sector cards, photo/text heritage layout and compact footer.

PERFORMANCE
42 selected images converted to WebP: 24.14 MB to 4.34 MB (82% reduction). Cleaned Supun Arcade fallback photo: 1.98 MB to 148 KB. Separate fast-start videos: desktop 17.51 MB, mobile 6.16 MB, replacing the 81.76 MB hero download. The building photo displays before the first video frame and remains if video fails. Reduced-motion/data-saving visitors can choose to play the film. Offscreen photos retain lazy loading. Admin components load separately from public pages. Apache compression and caching rules included.

APACHE / CPANEL UPLOAD
1. Back up current files and custom .htaccess rules.
2. Extract the ZIP locally. Its index.html belongs directly in public_html (no enclosing dist folder).
3. Upload assets, images, logos and videos FIRST. Upload index.html LAST, only when all media and assets have finished uploading.
4. Preserve your existing API, server, uploads, database, .env and custom rewrite/proxy rules. Merge the compression and caching blocks from the supplied .htaccess into your existing .htaccess. Use the supplied full .htaccess only if your site has no custom API/proxy rules.
5. Clear CDN/hosting cache and browser cache. Open /release-v10.json to verify the installed version says V10.
6. Verify homepage, mobile menu, About, Our Companies, Camy Products, Careers, News and Contact, including direct page URLs.

EXISTING NODE HOSTING
Merge ZIP contents into the application's dist directory, with index.html at dist/index.html. Preserve the existing backend, database, uploads and environment. No database migration is required. Configure equivalent gzip/cache headers in your proxy if not using Apache.

NOTES
This is a production frontend package. Admin/database functionality still requires your existing Node API at /api. Nginx requires try_files $uri $uri/ /index.html; for React routes. Older 82 MB hero video and superseded large Arcade PNGs are intentionally omitted; originals remain in the project. Real loading times depend on hosting and visitor connectivity.

VALIDATION
Production build, TypeScript and targeted ESLint checks passed. Seven public pages checked at widths 360, 390, 540, 768 and 1440: no horizontal overflow, broken images or page errors in the local fallback-content checks. Desktop/mobile playback, source selection, mobile navigation and failed-video photo fallback verified in Chrome. Every ZIP entry verified against the build with SHA256; archive checksum supplied alongside. No live deployment performed.



