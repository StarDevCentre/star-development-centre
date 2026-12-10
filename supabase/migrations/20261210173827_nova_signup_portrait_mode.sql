-- Keep existing players' avatar choices. Nova signups choose private photo / initials.
-- All existing family RLS policies continue to govern profile access.
alter table public.player_space_profiles
 add column portrait_mode text not null default 'avatar'
 check (portrait_mode in ('avatar','photo_initials'));
grant update(portrait_mode) on public.player_space_profiles to authenticated;
