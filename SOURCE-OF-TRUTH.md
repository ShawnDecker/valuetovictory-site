# Which folder is the live site?

**`frontend-app/` is the source of truth for valuetovictory.com.** It is the Vite/React source, and its own `vercel.json` has the routes, rewrites and redirects (including `/loav`).

- Deploy: `cd frontend-app && npx vercel --prod --yes` (project `valuetovictory-site`). Then check nested paths such as `/loav`, `/member` (308) and `/VTVScore`, not just `/`.
- 🔴 Git auto-deploy is ON: merging to `master` DEPLOYS PRODUCTION from `frontend-app/` (root `vercel.json`). If you CLI-deploy from a local copy, commit the same files here right after, or the next merge rolls the site back. (Synced to live 2026-12-11.)
- Homepage prerender: after ANY homepage change run `python frontend-app/scripts/snapshot_home.py` (needs `vite preview --port 4317`), so AI crawlers don't read stale text.
- `app/` (prebuilt `dist` + `public`) and the root `vercel.json` are the **older layout**. They're kept for history; don't deploy from them. On 2026-11-27 a Git auto-deploy from that layout replaced production and took `/loav` offline.
- 2026-12-18: the broken `public/shawnedecker/` files (saved HTML pages) were deleted from `frontend-app/`, along with two stock photos of strangers (`shawn-hero.png`, `shawn-photo.jpg`). Copies remain under the old `app/` layout, which is not deployed.
