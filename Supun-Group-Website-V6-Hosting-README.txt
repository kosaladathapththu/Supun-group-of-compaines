SUPUN GROUP WEBSITE V6 - 1 DECEMBER 2026

Homepage hero retains the approved split text/video design, matched column heights, responsive heading sizes and statistics. Hero text now uses the site default foreground, primary blue and muted text colors. Decorative waves removed. The homepage building photo has the Sirasa Garment words and striped logo removed without blur.

APACHE / CPANEL
Back up the current site. Extract the ZIP locally and merge its contents directly into public_html (no enclosing dist folder). Upload assets/images/logos/videos first and index.html last. Preserve existing API, server, uploads, database and .env. Keep your current .htaccess if it contains API proxy or custom rules; the supplied .htaccess is a basic React SPA fallback. Clear browser/CDN cache after upload.

EXISTING NODE HOSTING
Merge ZIP contents into the application's dist directory, with index.html at dist/index.html. Preserve server, database, uploads and environment. No database migration is required.

STATIC HOSTING
Extract into the document root. Apache requires .htaccess rewrite support. Nginx requires: try_files $uri $uri/ /index.html;
Admin/database features require the existing Node backend at /api. This ZIP is the production frontend and does not include backend files or secrets.

VALIDATION
Production build and TypeScript checks passed. ZIP entries were checked against dist by path and uncompressed size. Includes hero video, cleaned building photo, .htaccess and client routing assets. SHA256 checksum is supplied beside the ZIP. No live deployment was performed. Verify desktop/mobile layout and direct page links after uploading.

