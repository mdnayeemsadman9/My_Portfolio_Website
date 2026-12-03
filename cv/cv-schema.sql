-- Academic CV page: public read, owner-only editing and public PDF download.
-- Run this AFTER workspace/supabase-schema.sql in Supabase SQL Editor.
-- Owner accounts are restricted to the two email addresses listed below.
-- To change the allowed owner email(s), update the policies in this file before running it.

create table if not exists public.cv_site_content (
  id smallint primary key default 1 check (id = 1),
  owner_id uuid not null references auth.users(id) on delete restrict,
  content jsonb not null,
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.cv_site_content enable row level security;

drop policy if exists cv_public_read on public.cv_site_content;
create policy cv_public_read on public.cv_site_content
  for select to anon, authenticated
  using (is_published = true);

drop policy if exists cv_owner_read on public.cv_site_content;
create policy cv_owner_read on public.cv_site_content
  for select to authenticated
  using (auth.uid() = owner_id);

drop policy if exists cv_owner_insert on public.cv_site_content;
create policy cv_owner_insert on public.cv_site_content
  for insert to authenticated
  with check (
    auth.uid() = owner_id
    and lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'mdnayeemsadman@gmail.com',
      'iec.sadman24@gzu.edu.cn'
    )
  );

drop policy if exists cv_owner_update on public.cv_site_content;
create policy cv_owner_update on public.cv_site_content
  for update to authenticated
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create or replace function public.cv_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists cv_site_content_updated_at on public.cv_site_content;
create trigger cv_site_content_updated_at
  before update on public.cv_site_content
  for each row execute function public.cv_set_updated_at();

-- Public bucket for the downloadable CV PDF.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cv-public', 'cv-public', true, 15728640, array['application/pdf'])
on conflict (id) do update
set public = true, file_size_limit = 15728640,
    allowed_mime_types = array['application/pdf'];

drop policy if exists cv_pdf_public_read on storage.objects;
create policy cv_pdf_public_read on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'cv-public');

drop policy if exists cv_pdf_owner_insert on storage.objects;
create policy cv_pdf_owner_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'cv-public'
    and (storage.foldername(name))[1] = 'cv'
    and lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'mdnayeemsadman@gmail.com',
      'iec.sadman24@gzu.edu.cn'
    )
  );

drop policy if exists cv_pdf_owner_update on storage.objects;
create policy cv_pdf_owner_update on storage.objects
  for update to authenticated
  using (
    bucket_id = 'cv-public'
    and (storage.foldername(name))[1] = 'cv'
    and lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'mdnayeemsadman@gmail.com',
      'iec.sadman24@gzu.edu.cn'
    )
  )
  with check (
    bucket_id = 'cv-public'
    and (storage.foldername(name))[1] = 'cv'
    and lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'mdnayeemsadman@gmail.com',
      'iec.sadman24@gzu.edu.cn'
    )
  );

drop policy if exists cv_pdf_owner_delete on storage.objects;
create policy cv_pdf_owner_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'cv-public'
    and (storage.foldername(name))[1] = 'cv'
    and lower(coalesce(auth.jwt() ->> 'email', '')) in (
      'mdnayeemsadman@gmail.com',
      'iec.sadman24@gzu.edu.cn'
    )
  );
