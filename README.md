# Amar Poribar — আমার পরিবার

A private family portal designed for GitHub Pages with Supabase authentication, PostgreSQL and private photo storage.

## Features in this first frontend release

- Supabase email/password sign-in and password reset
- Overview dashboard with family counts and upcoming events/birthdays
- Family directory, branch grouping and search/filter
- Family tree branch overview
- Events and birthday/anniversary entries
- Photo albums with private Supabase Storage uploads and signed image URLs
- Family announcements
- Admin-only create actions enforced by Supabase RLS
- Responsive Bengali-inspired design

## 1. Create the Supabase project

1. Create a project at https://supabase.com/dashboard.
2. Open **Project Settings → API** (or API Keys) and copy the Project URL and anon/publishable key.
3. Edit `js/config.js` and replace the two placeholders. Never use a `service_role` or secret key in this repository.
4. In **SQL Editor**, run the full contents of `supabase/schema.sql`.

## 2. Create the first administrator

1. In Supabase, open **Authentication → Users → Add user** and create the administrator account with a verified email.
2. Open the new user and copy its UUID.
3. In SQL Editor, run (substitute your UUID and display name):

```sql
insert into public.profiles (id, display_name, role)
values ('YOUR-AUTH-USER-UUID', 'Your Name', 'admin');
```

4. Sign in to the website with that email and password.
5. Add family branches and family members. For each invited relative, create their Auth user and matching `profiles` row with role `member`. Optionally link their profile to the matching family member by setting `member_id`.

Do not enable public sign-ups. Admin provisioning is intentional for a family-only portal.

## 3. Run locally

This is a static site; no Python server is required. From the project directory:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000. Configure the Supabase URL and public key first.

## 4. Publish with GitHub Pages

1. Create a GitHub repository named `amar-poribar`.
2. Commit and push the project files to the `main` branch.
3. In the repository, open **Settings → Pages → Build and deployment**.
4. Choose **GitHub Actions** as the source. The included `.github/workflows/deploy.yml` deploys the root directory on every push to `main`.
5. Wait for the Actions workflow to finish. Your URL will be `https://YOUR_USERNAME.github.io/amar-poribar/`.
6. In Supabase **Authentication → URL Configuration**, add your GitHub Pages URL to **Site URL** and **Redirect URLs**. Also add `http://localhost:8000/**` for local testing.

## Privacy and security notes

- GitHub Pages is public static hosting. Authentication and data privacy are provided by Supabase, not by GitHub Pages.
- The Supabase anon/publishable key is intended for browser use. RLS policies are essential; never put a service-role/secret key in frontend code.
- The supplied SQL enables RLS and makes the photo bucket private. Only authenticated users with a matching `profiles` row can read family data; only admins can create/manage shared records and upload photos.
- Family data should never be placed in HTML, JavaScript constants, repository JSON files or public image folders.
- Before real family use, test policies with a non-admin account, turn off public sign-up, enforce strong passwords, and consider enabling MFA for administrators.
- The first version's family tree groups people by branch; relationship connector visualization is a planned next step. Birthday cards are currently derived from member birth dates; add birthdays as events too if you want them visible in the full event list.
- Photo uploads are admin-only in this version. The signed URLs used for viewing expire after one hour.

## Current scope / next improvements

- Parent/child/spouse relationship editor and visual tree connectors
- Member self-service profile updates with approval workflow
- Birthday reminders/notifications
- Event RSVP and family comments
- Admin audit log and database backup plan
