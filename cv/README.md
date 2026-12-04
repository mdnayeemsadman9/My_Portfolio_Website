# Academic CV page — owner editing setup

The public CV page is served from `/cv/`. It is pre-populated from the uploaded 2026 academic CV and includes an owner-only editor.

## Long-term design and editing

The public CV uses a responsive, restrained 3D presentation with a real profile portrait, subtle molecular visual details, pointer-based depth on supported desktop devices, and reduced-motion support. Printing remains flat and conventional for academic applications.

The owner can create, rename, reorder and remove custom CV sections, then add entries with dates, descriptions, public links and optional image URLs. The owner toolbar also supports JSON export and restore so the academic record can be backed up independently. Custom content is stored in the existing JSONB CV record; no additional table is required for custom sections.

The structure is intended for long-term updates, but no static host or cloud service can be guaranteed for 30 years. Keep regular JSON and PDF backups and periodically review hosting, account recovery and database access.

## What visitors can see

- Academic profile and contact details
- Research interests
- Peer-reviewed publications and DOI links
- Submitted manuscripts and ongoing review projects
- Research experience
- Education
- Technical and research skills
- Courses and training
- Conferences and academic activities
- Languages and references
- Browser Print / Save as PDF, plus owner-uploaded downloadable CV PDF when configured

## Owner editing

The page reads the same Supabase URL and anon/publishable key from `workspace/config.js`.

1. Complete the Supabase project setup in `workspace/README.md` and add the publishable/anon key to `workspace/config.js`.
2. In Supabase SQL Editor, run the combined `database/setup.sql` file once. It creates both the workspace and CV schemas.
4. Open the public CV page and select **Owner login → Create owner account** (or sign in if you already created the account in the Research Workspace).
5. Use one of the owner email addresses permitted by the SQL policies:
   - `mdnayeemsadman@gmail.com`
   - `iec.sadman24@gzu.edu.cn`
6. If email confirmation is enabled, confirm the message before signing in.
7. Once signed in, the page displays an owner toolbar and an **Edit section** control beside each section. Each section has its own Save changes action. Use **Manage sections** to add, rename, reorder or remove custom sections; use **Export backup** and **Restore backup** to preserve or recover the complete CV. Changes are stored in the Supabase database and become visible to public visitors.
8. Select **Upload / replace CV PDF** to upload the original PDF from your device. The file is placed in a public read-only bucket; only the authorized owner email can upload, replace or delete it.

## Owner email security

The allowed owner emails are hard-coded in the database policies in `cv/cv-schema.sql`. This is deliberate: the page is public, but edits must not be public. If you want to use a different owner email, update the allowlist in the SQL policies before running the schema. Do not rely on hiding the Edit button as security; Supabase Row Level Security is the enforcement layer.

## Important notes

- The public CV data is intended to be visible to anyone who visits the site. Review contact details before publishing.
- Do not place Supabase service-role keys or database passwords in browser files. Only the anon/publishable key belongs in `workspace/config.js`.
- The public page is prefilled from the uploaded CV. Until a PDF is uploaded through the owner toolbar, visitors can use Print / Save as PDF. After setup, sign in as owner and use Upload / replace CV PDF to publish the original uploaded CV file.
- Owner edits persist in Supabase, not only in the browser. Demo/local storage is not used for CV editing.
- Keep an independent backup of the CV PDF and periodically export or back up the database.
