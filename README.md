# ELVORIA — Store + Admin Panel (Cloudflare Pages + Functions + D1)

Public shop: unchanged design/pages, now loads products from the database (`/api/products`).
Admin panel: `https://YOUR-SITE/admin/` — login, add/edit/delete products, multiple images, purchase & selling price, auto profit, discount %, availability, 4 categories.

## Architecture (all free, no card needed)
- **Cloudflare Pages Functions** (`functions/`) = secure backend. **D1** = database + image storage (images are resized in the browser to ≤1000px JPEG before upload).
- Admin password/session secret live only in Cloudflare **encrypted secrets** — never in frontend code. Session = signed HttpOnly cookie (12h), login rate-limited (5 tries / 15 min), CSRF-protected.
- Purchase price/profit are never sent to the public shop API.
- Free limits: 100,000 function requests/day, 5 GB D1. Images are cached for a year at the edge/browser.

## Deployment (step by step)
Note: the Cloudflare dashboard's drag-and-drop upload does NOT include Functions. Use GitHub (easiest, no command line) or Wrangler.

1. **Create the database:** Cloudflare dashboard → Storage & Databases → D1 → Create database, name `elvoria-db`.
2. Open it → **Console** tab → paste the contents of `schema.sql` → Execute (if it complains, run the 4 statements one at a time).
3. **Upload the code to GitHub:** create a free account + new private repository → "Add file → Upload files" → drag in ALL files and folders of this project (including `functions`, `admin`, `_headers`, `_routes.json`) → Commit.
4. **Create the Pages project:** Workers & Pages → Create → Pages → Connect to Git → choose the repo. Build command: leave empty. Build output directory: `/`. Deploy.
5. **Bind the database:** Pages project → Settings → Bindings (Functions) → Add → D1 database → Variable name `DB` → select `elvoria-db` → Save (for Production, and Preview if you use it).
6. **Set secrets:** Settings → Variables and Secrets → Add (type *Secret*): `ADMIN_EMAIL` (your login email), `ADMIN_PASSWORD` (long, unique), `SESSION_SECRET` (any 40+ random characters). Save.
7. **Redeploy:** Deployments → latest → Retry deployment (bindings/secrets apply to new deployments).
8. Visit `/admin/`, sign in, add your first product. It appears on the shop within ~20 seconds.

Wrangler alternative: `npx wrangler d1 create elvoria-db`, `npx wrangler d1 execute elvoria-db --remote --file=schema.sql`, `npx wrangler pages deploy . --project-name elvoria`, then do steps 5–7 in the dashboard.

Local test: copy `.dev.vars.example` to `.dev.vars`, then `npx wrangler pages dev . --d1 DB=elvoria-db` (uses a local D1; run `npx wrangler d1 execute elvoria-db --local --file=schema.sql` first).

## Daily use
- Add/edit/delete products in `/admin/`. Selling price = price before discount; Discount % reduces it; Profit = final price − purchase price.
- Unchecking "Available" shows "Sold Out" and blocks adding to cart.
- Change your admin password: edit the `ADMIN_PASSWORD` secret, then redeploy. Everyone is signed out when you change `SESSION_SECRET`.
- Until the database is connected, or if it is unreachable, the shop falls back to the sample products in `products.js`.
- WhatsApp number, cities and policy text are still edited in `products.js`.
- Optional hardening: put `/admin/*` behind Cloudflare Access (free for up to 50 users) for a second login layer.
