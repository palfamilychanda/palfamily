# PAL Family (পাল পরিবার) — public prototype

A Bengali-inspired static family portal hosted on GitHub Pages. The family identity and website branding are **PAL Family**; the Bengali name is **পাল পরিবার**.

## Current version

- No login or password.
- Static sample content in `js/app.js`.
- Family directory, branch overview, events, album placeholders and noticeboard sections.
- No Supabase connection yet; no data is shared or synchronised between visitors.

## Important privacy note

GitHub Pages is public hosting. Anyone with the URL can open the site, and its contents can be discovered by others. Do not publish private contact details, exact addresses, sensitive dates, or family photographs in this version. Replace sample content only with information the family is comfortable making public.

## Update content

Edit the `sample` object near the top of `js/app.js`, commit the changes, and GitHub Pages will redeploy. Changes are shared with all visitors after deployment.

## Deploy

Repository Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.

## Later release

Supabase authentication, database-backed family records, protected photo storage, member invitations and row-level security can be added when private family access is required. Do not enable anonymous write access to real family data.
