# Academic CV page — owner editing setup

The public CV page is served from `/cv/`. It is pre-populated from the uploaded 2026 academic CV and includes an owner-only editor.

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
- A downloadable CV PDF when one has been uploaded, or browser Print / Save as PDF before then

## Owner editing

The page reads the same Supabase URL and anon/publishable key from `workspace/config.js`.

1. Complete the Supabase project setup in `workspace/README.md` and replace the placeholders in `workspace/config.js`.
2. In Supabase SQL Editor, run `workspace/supabase-schema.sql` if it has not already been run.
3. Run the full `cv/cv-schema.sql` file.
4. Open the public CV page and select **Owner login → Create owner account** (or sign in if you already created the account in the Research Workspace).
5. Use one of the owner email addresses permitted by the SQL policies:
   - `mdnayeemsadman@gmail.com`
   - `iec.sadman24@gzu.edu.cn`
6. If email confirmation is enabled, confirm the message before signing in.
7. Once signed in, the page displays an owner toolbar and an **Edit section** control beside each section. Each section has its own Save changes action. Changes are stored in the Supabase database and become visible to public visitors.
8. Select **Upload / replace CV PDF** to upload the original PDF from your device. The file is placed in a public read-only bucket; only the authorized owner email can upload, replace or delete it.

## Owner email security

The allowed owner emails are hard-coded in the database policies in `cv/cv-schema.sql`. This is deliberate: the page is public, but edits must not be public. If you want to use a different owner email, update the allowlist in the SQL policies before running the schema. Do not rely on hiding the Edit button as security; Supabase Row Level Security is the enforcement layer.

## Important notes

- The public CV data is intended to be visible to anyone who visits the site. Review contact details before publishing.
- Do not place Supabase service-role keys or database passwords in browser files. Only the anon/publishable key belongs in `workspace/config.js`.
- The first version of the public page is prefilled from the uploaded CV. The original PDF binary is not embedded in the static repository at this stage; upload it through the owner toolbar after Supabase is configured. Until then, visitors can use Print / Save as PDF to save the rendered CV.
- Owner edits persist in Supabase, not only in the browser. Demo/local storage is not used for CV editing.
- Keep an independent backup of the CV PDF and periodically export or back up the database.
