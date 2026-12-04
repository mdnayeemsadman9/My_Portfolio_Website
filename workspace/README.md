# Nayeem Sadman — Research Workspace

A private, long-term research and academic management workspace designed to grow from 2026 through 2030 and beyond.

## Architecture

- **Public portfolio:** the existing GitHub Pages website.
- **Private workspace:** this folder, served at `/workspace/`.
- **Authentication/database:** Supabase Auth + PostgreSQL.
- **Private files:** Supabase Storage bucket named `research-files`.
- **Security:** Row Level Security on every user-owned table; private file objects are stored under the authenticated user's UUID.
- **Demo mode:** works without Supabase so the interface can be reviewed. Demo data is stored in this browser only and is not a secure cloud backup.

## Modules

Overview, Research Projects, Daily Research Log, Tasks & Deadlines, Literature & Files, Manuscripts, Experiments, Research Gallery, Certificates, 2030 Roadmap, Idea Vault, Collaborators, user-defined custom sections with configurable fields and records, Settings & Backup.

## Supabase setup

1. The Supabase project has already been created: `Nayeem Research Hub` (project ref `ppgumjtergfxwmhupodq`, Singapore region).
2. Open [SQL Editor](https://supabase.com/dashboard/project/ppgumjtergfxwmhupodq/sql/new) in that project.
3. Open `database/setup.sql` in this repository, copy the entire file, paste it into SQL Editor, and click **Run**. This installs the private research tables, custom-section tables, secure file bucket and owner-editable public CV schema. It is safe to run again after a workspace update because the script uses idempotent table/policy setup.
4. Open [Project Settings → API Keys](https://supabase.com/dashboard/project/ppgumjtergfxwmhupodq/settings/api-keys) (or **Settings → API** in older dashboard layouts).
5. Copy the **Publishable key** (starts with `sb_publishable_`) or the legacy `anon` key. The Project URL is already set in `workspace/config.js`. Never copy or share the `service_role` or `secret` key.
6. Edit `workspace/config.js` and replace the publishable-key placeholder. The project URL is already populated:
   - `SUPABASE_ANON_KEY` (paste the Supabase **Publishable key** beginning `sb_publishable_`, or the legacy `anon` key). Do not use a `service_role` or secret key.
7. Commit the updated `config.js` to your GitHub Pages branch. A browser-visible publishable/anon key is expected for this static architecture; the database and storage policies are the security boundary.
8. In **Authentication → URL Configuration**, set the Site URL to your portfolio root and add both the CV and workspace URLs to Redirect URLs:
   `https://mdnayeemsadman9.github.io/My_Portfolio_Website/`
   `https://mdnayeemsadman9.github.io/My_Portfolio_Website/cv/`
   `https://mdnayeemsadman9.github.io/My_Portfolio_Website/workspace/`
9. Create your account using the workspace sign-up screen. If email confirmation is enabled, confirm the message before signing in.
10. Once your own account is working, consider disabling public sign-ups in Supabase Authentication settings. Keep password recovery enabled and retain a secure recovery email.
11. Test with a second account only if you want to verify isolation. It must not be able to read the first account's records or files.

## Important security rules

- Never place a Supabase `service_role` key, database password, or other secret in `workspace/config.js`, HTML, JavaScript, or GitHub.
- Do not upload identifiable human-subject data, clinical records, unpublished collaborator data, or institution-restricted material unless you have permission and the relevant data-governance approval.
- The `research-files` bucket is private. Files are opened through short-lived signed URLs after authentication.
- Do not make the storage bucket public.
- Demo mode uses browser local storage. It is only for interface testing; do not use it for confidential research records.
- Keep a separate, periodic backup of important files and exported workspace JSON. A cloud sync is not a complete backup strategy.

## GitHub Pages deployment

The folder is static and can be served from the existing GitHub Pages site. If Pages publishes from the repository root, the workspace path will be:

`https://mdnayeemsadman9.github.io/My_Portfolio_Website/workspace/`

The parent portfolio should link to `workspace/`.

## Custom sections

Open **My custom sections** in the workspace to create as many personal sections as you need. Each section has a name, description, and up to 15 configurable fields. Add, edit, delete and reorder sections; add, edit and delete records inside each section. The section definitions and records sync to Supabase in cloud mode and remain in this browser in demo mode.

## Current release scope

The interface supports the research modules, custom sections, record CRUD, JSON export, private-file upload and signed download flows. Real account creation, sign-in, password recovery and cloud storage remain unavailable until the Supabase publishable key is added to `workspace/config.js` and `database/setup.sql` has been run in the Supabase project. Before relying on it for real research records, verify the RLS policies, test login/password recovery, test file upload/download, and perform a second-account isolation test.
