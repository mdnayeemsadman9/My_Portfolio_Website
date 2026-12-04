-- Nayeem Research Hub — combined Supabase setup
-- Project: https://ppgumjtergfxwmhupodq.supabase.co
-- Run the complete script once in Supabase Dashboard > SQL Editor.
-- It creates private research tables/storage and the public-read, owner-editable CV.
-- It is designed to be re-runnable for the policies/triggers/bucket definitions.
-- Never place a service_role or secret key in website code.

-- Nayeem Sadman Research Workspace
-- Run this entire file once in Supabase SQL Editor.
-- All workspace tables are private and scoped to auth.uid().
-- Never use a Supabase service_role key in browser code.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  display_name text,
  institution text,
  academic_stage text,
  timezone text not null default 'Asia/Dhaka',
  bio text,
  avatar_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.research_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  short_code text,
  research_area text,
  summary text,
  objectives text,
  status text not null default 'planning'
    check (status in ('idea','planning','active','on_hold','completed','archived')),
  start_date date,
  target_date date,
  completed_date date,
  tags text[] not null default '{}',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id)
);

create table if not exists public.research_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid,
  log_date date not null default current_date,
  title text not null,
  category text not null default 'other'
    check (category in ('literature','experiment','analysis','writing','meeting','planning','other')),
  content text,
  findings text,
  challenges text,
  next_steps text,
  duration_minutes integer check (duration_minutes is null or duration_minutes >= 0),
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint research_logs_project_owner_fk
    foreign key (project_id, user_id)
    references public.research_projects(id, user_id) on delete cascade
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid,
  title text not null,
  description text,
  status text not null default 'todo'
    check (status in ('todo','in_progress','done','cancelled')),
  priority text not null default 'medium'
    check (priority in ('low','medium','high','urgent')),
  due_date date,
  completed_at timestamptz,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint tasks_project_owner_fk
    foreign key (project_id, user_id)
    references public.research_projects(id, user_id) on delete cascade
);

create table if not exists public.library_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid,
  title text not null,
  item_type text not null default 'paper'
    check (item_type in ('paper','book','dataset','protocol','report','notes','software','other')),
  authors text,
  journal text,
  publication_year integer,
  doi text,
  source_url text,
  abstract text,
  notes text,
  storage_path text,
  original_filename text,
  mime_type text,
  file_size bigint,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint library_items_project_owner_fk
    foreign key (project_id, user_id)
    references public.research_projects(id, user_id) on delete cascade
);

create table if not exists public.manuscripts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid,
  title text not null,
  manuscript_type text default 'research_article',
  target_journal text,
  status text not null default 'idea'
    check (status in ('idea','outline','drafting','internal_review','submitted','under_review','revision','accepted','published','rejected','withdrawn')),
  version_label text,
  abstract text,
  submission_date date,
  decision_date date,
  doi text,
  notes text,
  storage_path text,
  original_filename text,
  mime_type text,
  file_size bigint,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint manuscripts_project_owner_fk
    foreign key (project_id, user_id)
    references public.research_projects(id, user_id) on delete cascade
);

create table if not exists public.experiments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid,
  title text not null,
  experiment_date date,
  status text not null default 'planned'
    check (status in ('planned','in_progress','completed','analysing','repeated','cancelled')),
  hypothesis text,
  protocol text,
  materials text,
  methods text,
  observations text,
  results text,
  interpretation text,
  next_steps text,
  storage_path text,
  original_filename text,
  mime_type text,
  file_size bigint,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint experiments_project_owner_fk
    foreign key (project_id, user_id)
    references public.research_projects(id, user_id) on delete cascade
);

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid,
  title text not null,
  category text default 'research_image',
  description text,
  capture_date date,
  storage_path text,
  original_filename text,
  mime_type text,
  file_size bigint,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint gallery_items_project_owner_fk
    foreign key (project_id, user_id)
    references public.research_projects(id, user_id) on delete cascade
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  issuer text,
  issue_date date,
  expiry_date date,
  credential_id text,
  credential_url text,
  notes text,
  storage_path text,
  original_filename text,
  mime_type text,
  file_size bigint,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.roadmap_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  category text not null default 'research'
    check (category in ('research','publication','skills','education','career','networking','funding','other')),
  target_year integer not null default 2027 check (target_year between 2026 and 2035),
  target_date date,
  status text not null default 'planned'
    check (status in ('planned','in_progress','completed','deferred','cancelled')),
  priority text not null default 'medium'
    check (priority in ('low','medium','high')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.research_ideas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid,
  title text not null,
  idea text,
  rationale text,
  status text not null default 'captured'
    check (status in ('captured','exploring','promising','converted_to_project','parked')),
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint research_ideas_project_owner_fk
    foreign key (project_id, user_id)
    references public.research_projects(id, user_id) on delete cascade
);

create table if not exists public.collaborations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid,
  name text not null,
  institution text,
  role text,
  email text,
  start_date date,
  end_date date,
  status text not null default 'active'
    check (status in ('active','potential','completed','inactive')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint collaborations_project_owner_fk
    foreign key (project_id, user_id)
    references public.research_projects(id, user_id) on delete cascade
);


-- User-defined workspace sections and their flexible JSON records.
create table if not exists public.custom_sections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  fields jsonb not null default '["Date","Status","Notes"]'::jsonb
    check (jsonb_typeof(fields) = 'array'),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id)
);

create table if not exists public.custom_section_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  section_id uuid not null,
  title text not null,
  record_data jsonb not null default '{}'::jsonb
    check (jsonb_typeof(record_data) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint custom_section_records_owner_fk
    foreign key (section_id, user_id)
    references public.custom_sections(id, user_id) on delete cascade
);

-- Apply owner-only Row Level Security to every research table.
do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'research_projects','research_logs','tasks','library_items','manuscripts',
    'experiments','gallery_items','certificates','roadmap_items','research_ideas','collaborations',
    'custom_sections','custom_section_records'
  ]
  loop
    execute format('alter table public.%I enable row level security', table_name);
    execute format('drop policy if exists owner_all on public.%I', table_name);
    execute format(
      'create policy owner_all on public.%I for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id)',
      table_name
    );
    execute format('drop trigger if exists set_updated_at on public.%I', table_name);
    execute format(
      'create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      table_name
    );
  end loop;
end $$;

alter table public.profiles enable row level security;
drop policy if exists profile_select_own on public.profiles;
drop policy if exists profile_insert_own on public.profiles;
drop policy if exists profile_update_own on public.profiles;
create policy profile_select_own on public.profiles
  for select to authenticated using (auth.uid() = id);
create policy profile_insert_own on public.profiles
  for insert to authenticated with check (auth.uid() = id);
create policy profile_update_own on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop trigger if exists set_updated_at on public.profiles;
create trigger set_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- Create a profile automatically when a new account is registered.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Private file bucket. Each object path must begin with the authenticated user's UUID.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'research-files',
  'research-files',
  false,
  52428800,
  array[
    'application/pdf','image/jpeg','image/png','image/webp','image/tiff',
    'text/plain','text/csv','application/zip',
    'application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation'
  ]
)
on conflict (id) do update
set public = false,
    file_size_limit = 52428800,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists research_files_select_own on storage.objects;
drop policy if exists research_files_insert_own on storage.objects;
drop policy if exists research_files_update_own on storage.objects;
drop policy if exists research_files_delete_own on storage.objects;

create policy research_files_select_own on storage.objects
  for select to authenticated
  using (bucket_id = 'research-files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy research_files_insert_own on storage.objects
  for insert to authenticated
  with check (bucket_id = 'research-files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy research_files_update_own on storage.objects
  for update to authenticated
  using (bucket_id = 'research-files' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'research-files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy research_files_delete_own on storage.objects
  for delete to authenticated
  using (bucket_id = 'research-files' and (storage.foldername(name))[1] = auth.uid()::text);

-- Helpful indexes for dashboard filtering and project timelines.
create index if not exists research_projects_user_status_idx on public.research_projects(user_id, status);
create index if not exists research_logs_user_date_idx on public.research_logs(user_id, log_date desc);
create index if not exists tasks_user_status_due_idx on public.tasks(user_id, status, due_date);
create index if not exists library_items_user_type_idx on public.library_items(user_id, item_type);
create index if not exists manuscripts_user_status_idx on public.manuscripts(user_id, status);
create index if not exists roadmap_items_user_year_idx on public.roadmap_items(user_id, target_year, status);
create index if not exists custom_sections_user_order_idx on public.custom_sections(user_id, sort_order);
create index if not exists custom_section_records_user_section_idx on public.custom_section_records(user_id, section_id, created_at desc);


-- ============================================================
-- PUBLIC ACADEMIC CV: public read, allowlisted owner write
-- ============================================================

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

