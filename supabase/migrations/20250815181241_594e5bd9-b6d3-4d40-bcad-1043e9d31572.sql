-- Fix the function search path security warning
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS trigger as $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name'
  );
  RETURN new;
END;
$$ language plpgsql security definer set search_path = public;