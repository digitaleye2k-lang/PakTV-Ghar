-- Shared video likes/dislikes and comments. Guests sign in anonymously; all access goes through RPCs.
create table if not exists public.pgh_video_votes (
  video text not null check (video ~ '^[A-Za-z0-9_-]{6,24}$'),
  user_id uuid not null references auth.users(id) on delete cascade,
  vote smallint not null check (vote in (-1,1)),
  updated_at timestamptz not null default now(),
  primary key (video,user_id)
);
create table if not exists public.pgh_video_comments (
  id bigint generated always as identity primary key,
  video text not null check (video ~ '^[A-Za-z0-9_-]{6,24}$'),
  user_id uuid not null references auth.users(id) on delete cascade,
  author text not null default '' check (char_length(author)<=30),
  body text not null check (char_length(body) between 1 and 500),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists pgh_video_comments_video_idx on public.pgh_video_comments(video,created_at desc);
create index if not exists pgh_video_comments_user_idx on public.pgh_video_comments(user_id,created_at desc);
alter table public.pgh_video_votes enable row level security;
alter table public.pgh_video_comments enable row level security;
revoke all on public.pgh_video_votes,public.pgh_video_comments from public,anon,authenticated;

create or replace function public.pgh_video_social(p_video text)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
  if coalesce(p_video,'') !~ '^[A-Za-z0-9_-]{6,24}$' then raise exception 'Invalid video'; end if;
  return jsonb_build_object(
    'likes',(select count(*) from public.pgh_video_votes where video=p_video and vote=1),
    'dislikes',(select count(*) from public.pgh_video_votes where video=p_video and vote=-1),
    'yours',(select vote from public.pgh_video_votes where video=p_video and user_id=auth.uid()),
    'comments',coalesce((select jsonb_agg(c order by (c->>'id')::bigint desc) from (
        select jsonb_build_object('id',id,'name',author,'body',body,'at',created_at,'mine',user_id=auth.uid()) c
        from public.pgh_video_comments where video=p_video and not hidden
        order by id desc limit 60) t),'[]'::jsonb));
end $$;

create or replace function public.pgh_video_vote(p_video text,p_vote integer)
returns jsonb language plpgsql security definer set search_path='' as $$
declare voter uuid:=auth.uid();
begin
  if voter is null or auth.role()<>'authenticated' then raise exception 'Guest sign-in required'; end if;
  if coalesce(p_video,'') !~ '^[A-Za-z0-9_-]{6,24}$' or p_vote not in (-1,0,1) then raise exception 'Invalid vote'; end if;
  if (select count(*) from public.pgh_video_votes where user_id=voter and updated_at>now()-interval '1 hour')>=120 then
    raise exception 'Too many votes, try later'; end if;
  if p_vote=0 then delete from public.pgh_video_votes where video=p_video and user_id=voter;
  else insert into public.pgh_video_votes(video,user_id,vote) values(p_video,voter,p_vote)
    on conflict (video,user_id) do update set vote=excluded.vote,updated_at=now(); end if;
  return public.pgh_video_social(p_video);
end $$;

create or replace function public.pgh_video_comment(p_video text,p_name text,p_body text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare voter uuid:=auth.uid(); b text:=btrim(coalesce(p_body,'')); n text:=left(btrim(coalesce(p_name,'')),30);
begin
  if voter is null or auth.role()<>'authenticated' then raise exception 'Guest sign-in required'; end if;
  if coalesce(p_video,'') !~ '^[A-Za-z0-9_-]{6,24}$' or char_length(b) not between 1 and 500 then raise exception 'Invalid comment'; end if;
  if b ~* '(https?://|www\.)' or n ~* '(https?://|www\.)' then raise exception 'Links are not allowed in comments'; end if;
  if exists(select 1 from public.community_blocked_terms t where lower(b||' '||n) like '%'||lower(t.phrase)||'%') then
    raise exception 'Comment not allowed'; end if;
  if exists(select 1 from public.pgh_video_comments where user_id=voter and created_at>now()-interval '20 seconds') then
    raise exception 'Please wait a moment before commenting again'; end if;
  if (select count(*) from public.pgh_video_comments where user_id=voter and created_at>now()-interval '24 hours')>=30 then
    raise exception 'Daily comment limit reached'; end if;
  insert into public.pgh_video_comments(video,user_id,author,body) values(p_video,voter,n,b);
  return public.pgh_video_social(p_video);
end $$;

create or replace function public.pgh_video_comment_delete(p_video text,p_id bigint)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
  if auth.uid() is null then raise exception 'Guest sign-in required'; end if;
  delete from public.pgh_video_comments where id=p_id and video=p_video and user_id=auth.uid();
  return public.pgh_video_social(p_video);
end $$;

revoke all on function public.pgh_video_social(text),public.pgh_video_vote(text,integer),public.pgh_video_comment(text,text,text),public.pgh_video_comment_delete(text,bigint) from public,anon,authenticated;
grant execute on function public.pgh_video_social(text) to anon,authenticated;
grant execute on function public.pgh_video_vote(text,integer),public.pgh_video_comment(text,text,text),public.pgh_video_comment_delete(text,bigint) to authenticated;
