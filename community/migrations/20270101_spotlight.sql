-- Ghar Spotlight (applied as Supabase migration pgh_spotlight)
create table if not exists public.pgh_spotlight(
  id bigint generated always as identity primary key,
  video_id text not null unique check (video_id ~ '^[A-Za-z0-9_-]{11}$'),
  title text not null check (char_length(title) between 1 and 150),
  channel text not null check (char_length(channel) between 1 and 80),
  channel_url text not null default '' check (channel_url='' or channel_url ~ '^https://(www\.)?youtube\.com/'),
  category text not null check (category in ('vlog','food','comedy','music','film','learn','tech','sport','culture')),
  note text not null default '' check (char_length(note)<=300),
  submitter_id uuid not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','removed')),
  featured boolean not null default false,
  reason text not null default '',
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
alter table public.pgh_spotlight enable row level security;
revoke all on public.pgh_spotlight from anon, authenticated;
create index if not exists pgh_spotlight_status_idx on public.pgh_spotlight(status, reviewed_at desc);
create index if not exists pgh_spotlight_submitter_idx on public.pgh_spotlight(submitter_id, created_at desc);

create or replace function public.pgh_spotlight_admin() returns boolean
language sql stable security definer set search_path to '' as $$
  select public.pgh_owner() or exists(
    select 1 from auth.users u where u.id=auth.uid()
      and lower(u.email)='digitaleye2k@proton.me' and u.email_confirmed_at is not null)
$$;

create or replace function public.pgh_spotlight_submit(p_video text,p_title text,p_channel text,p_channel_url text,p_category text,p_note text,p_agree boolean)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare me uuid:=auth.uid(); t text:=left(btrim(coalesce(p_title,'')),150); c text:=left(btrim(coalesce(p_channel,'')),80);
  n text:=left(btrim(coalesce(p_note,'')),300); u text:=btrim(coalesce(p_channel_url,'')); ex public.pgh_spotlight; new_id bigint;
begin
  if me is null then raise exception 'Please refresh the page and try again'; end if;
  if p_agree is not true then raise exception 'Please accept the Spotlight rules'; end if;
  if coalesce(p_video,'') !~ '^[A-Za-z0-9_-]{11}$' then raise exception 'That is not a valid YouTube video link'; end if;
  if t='' or c='' then raise exception 'Video title and channel name are needed'; end if;
  if u<>'' and u !~ '^https://(www\.)?youtube\.com/' then u:=''; end if;
  if n ~* '(https?://|www\.)' then raise exception 'Links are not allowed in the note'; end if;
  if exists(select 1 from public.community_blocked_terms b where lower(t||' '||c||' '||n) like '%'||lower(b.phrase)||'%') then
    raise exception 'This submission contains words we do not allow'; end if;
  select * into ex from public.pgh_spotlight where video_id=p_video;
  if found then return jsonb_build_object('id',ex.id,'status',ex.status,'duplicate',true); end if;
  if (select count(*) from public.pgh_spotlight where submitter_id=me and created_at>now()-interval '24 hours')>=3 then
    raise exception 'You can send up to 3 videos a day. Please try again tomorrow'; end if;
  insert into public.pgh_spotlight(video_id,title,channel,channel_url,category,note,submitter_id)
    values(p_video,t,c,u,p_category,n,me) returning id into new_id;
  return jsonb_build_object('id',new_id,'status','pending','duplicate',false);
end $$;

create or replace function public.pgh_spotlight_list() returns jsonb
language sql stable security definer set search_path to '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id',video_id,'title',title,'channel',channel,'channelUrl',channel_url,
    'category',category,'note',note,'featured',featured,'date',to_char(reviewed_at,'YYYY-MM-DD'))
    order by featured desc, reviewed_at desc),'[]'::jsonb)
  from (select * from public.pgh_spotlight where status='approved' order by featured desc, reviewed_at desc limit 200) s
$$;

create or replace function public.pgh_spotlight_mine() returns jsonb
language sql stable security definer set search_path to '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id',video_id,'title',title,'status',status,'reason',reason,
    'date',to_char(created_at,'YYYY-MM-DD')) order by created_at desc),'[]'::jsonb)
  from public.pgh_spotlight where submitter_id=auth.uid()
$$;

create or replace function public.pgh_spotlight_queue() returns jsonb
language plpgsql stable security definer set search_path to '' as $$
begin
  if not public.pgh_spotlight_admin() then raise exception 'Not allowed'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('key',id,'id',video_id,'title',title,'channel',channel,'channelUrl',channel_url,
    'category',category,'note',note,'status',status,'featured',featured,'reason',reason,
    'date',to_char(created_at,'YYYY-MM-DD HH24:MI')) order by (status='pending') desc, created_at desc),'[]'::jsonb)
    from (select * from public.pgh_spotlight order by (status='pending') desc, created_at desc limit 300) q);
end $$;

create or replace function public.pgh_spotlight_review(p_id bigint,p_status text,p_reason text default '',p_featured boolean default false)
returns jsonb language plpgsql security definer set search_path to '' as $$
begin
  if not public.pgh_spotlight_admin() then raise exception 'Not allowed'; end if;
  if p_status not in ('pending','approved','rejected','removed') then raise exception 'Bad status'; end if;
  update public.pgh_spotlight set status=p_status, reason=left(coalesce(p_reason,''),200),
    featured=coalesce(p_featured,false) and p_status='approved', reviewed_at=now() where id=p_id;
  return public.pgh_spotlight_queue();
end $$;

revoke all on function public.pgh_spotlight_admin(), public.pgh_spotlight_submit(text,text,text,text,text,text,boolean),
  public.pgh_spotlight_list(), public.pgh_spotlight_mine(), public.pgh_spotlight_queue(),
  public.pgh_spotlight_review(bigint,text,text,boolean) from public;
grant execute on function public.pgh_spotlight_list() to anon, authenticated;
grant execute on function public.pgh_spotlight_submit(text,text,text,text,text,text,boolean), public.pgh_spotlight_mine(),
  public.pgh_spotlight_queue(), public.pgh_spotlight_review(bigint,text,text,boolean), public.pgh_spotlight_admin() to authenticated;;
