-- Retire new sales only. Retain the service row and historical joins.
do $retire$
declare
  fn text := pg_get_functiondef('star_private.direct_booking(text,jsonb)'::regprocedure);
  signup text := pg_get_functiondef('public.star_request_player_programme(uuid,text)'::regprocedure);
  needle text;
begin
  foreach needle in array array[
    'from star_private.booking_services v),',
    'from star_private.booking_services v where (org is not null',
    'from star_private.booking_services where id=p_data->>''service_id'';',
    'from star_private.booking_services where id=p_data->>''service_id'' and fixed;'
  ] loop
    if position(needle in fn)=0 then raise exception 'Unexpected booking function'; end if;
    fn := replace(fn,needle,replace(needle,'from star_private.booking_services','from (select * from star_private.booking_services where id <> ''season_support'')' ||
      case when needle like '%services v%' then '' else ' active_services' end));
  end loop;
  if position(' or p_programme=''season-support''' in signup)=0 then raise exception 'Unexpected registration function'; end if;
  execute fn;
  execute replace(signup,' or p_programme=''season-support''','');
end
$retire$;

create or replace function star_private.prevent_retired_programme()
returns trigger language plpgsql set search_path='' as $$
begin
 if (new.programme='season-support' and (tg_op='INSERT' or new.programme is distinct from old.programme))
 or (new.recommended_programme='season-support' and (tg_op='INSERT' or new.recommended_programme is distinct from old.recommended_programme)) then
   raise exception 'This programme is no longer available.' using errcode='23514';
 end if;
 return new;
end $$;
revoke all on function star_private.prevent_retired_programme() from public,anon,authenticated;
create trigger prevent_retired_programme before insert or update of programme,recommended_programme on public.player_registrations
for each row execute function star_private.prevent_retired_programme();
