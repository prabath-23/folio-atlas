# Deployment

`npm run build` produces a fully static `dist/` folder. Upload its contents to any static host.
The site uses clean URLs (`/profiles/jessie-williams`), so the host must serve `index.html` for unknown
paths. Ready-made configuration is included for common hosts.

| Host | What to do |
| --- | --- |
| **Netlify** | Connect the repo (uses `netlify.toml`) or drag `dist/` into the dashboard. `_redirects` is included. |
| **Vercel** | Import the repo; framework "Vite". `vercel.json` handles rewrites. |
| **Cloudflare Pages** | Build `npm run build`, output `dist`. `_redirects` is included. |
| **Apache / cPanel** | Upload `dist/` contents to `public_html`. `.htaccess` is included (needs `mod_rewrite`). |
| **GitHub Pages** | Deploy `dist/`. `404.html` is generated automatically for deep links. |
| **Nginx** | See below. |

### Nginx

```nginx
server {
  listen 80;
  server_name example.com;
  root /var/www/folio-directory/dist;
  location / { try_files $uri $uri/ /index.html; }
  location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; }
}
```

### Hosting in a sub-folder

```bash
VITE_BASE=/talent/ npm run build
```

All routes and image paths adapt automatically. Update `RewriteBase` in `.htaccess` to match.

### Before going live

- [ ] Set `seo.siteUrl` in `src/data/site.json` to the real domain
- [ ] Verify image usage permission and choose a social preview image
- [ ] Replace `contact.email` and verify `contact.whatsapp` with the business owner
- [ ] Have the policy pages in `legal.json` reviewed
- [ ] `npm run build` completes without errors

### Live GitHub Pages deployment

The public site at https://test.prabath.in uses the root of the gh-pages branch of prabath-23/folio-atlas. After building, committing and pushing main, run `sh scripts/publish-pages.sh` from the repository root. This publishes only the static build, route entry points and Pages configuration. GitHub automatically deploys updates to gh-pages.
