-- Replace the email below with an existing user from Authentication -> Users.
do $$
declare admin_user_id uuid;
begin
select id into admin_user_id
from auth.users
where lower(email) = lower('gabrielsimeon.ikwor@gmail.com');
if admin_user_id is null then raise exception 'No Supabase Auth user found for ADMIN_EMAIL_HERE';
end if;
insert into public.admins (user_id)
values (admin_user_id) on conflict (user_id) do nothing;
end $$;