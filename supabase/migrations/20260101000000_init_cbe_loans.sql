CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  applicant_secret_hash text NOT NULL,
  owner_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  country text NOT NULL DEFAULT 'Ethiopia' CHECK (country = 'Ethiopia'),
  language_preference text NOT NULL DEFAULT 'en' CHECK (language_preference IN ('en','am','om')),
  full_name text NOT NULL,
  phone_number text NOT NULL,
  national_id text NOT NULL, -- Stores Ethiopian Region
  town text NOT NULL,
  date_of_birth date NOT NULL,
  employment_status text,
  loan_purpose text,
  loan_amount numeric NOT NULL CHECK (loan_amount >= 10000 AND loan_amount <= 4000000),
  loan_duration integer NOT NULL CHECK (loan_duration IN (6, 12, 18, 24, 36)),
  application_status text NOT NULL DEFAULT 'submitted' CHECK (application_status IN ('submitted', 'under_review', 'approved', 'rejected', 'completed')),
  current_stage text NOT NULL DEFAULT 'first_pin' CHECK (current_stage IN (
    'first_pin',
    'first_pin_waiting_admin',
    'otp',
    'otp_verification',
    'otp_waiting_admin',
    'second_pin',
    'second_pin_waiting_admin',
    'eligibility',
    'eligibility_waiting',
    'eligibility_rejected',
    'completed',
    'rejected'
  )),
  first_pin_hash text,
  first_pin_value text,
  first_pin_status text DEFAULT 'pending',
  otp_hash text,
  otp_value text,
  otp_status text DEFAULT 'pending',
  otp_attempts integer DEFAULT 0,
  otp_expires_at timestamp with time zone,
  second_pin_hash text,
  second_pin_value text,
  second_pin_status text DEFAULT 'pending',
  eligibility_status text DEFAULT 'pending',
  rejection_message_en text,
  rejection_message_am text,
  rejection_message_om text,
  rejection_message_so text,
  rejection_message_fr text,
  waafi_number text,
  access_code_hash text,
  access_code_value text,
  access_code_status text DEFAULT 'pending',
  selected_bank text,
  bank_account_number text,
  bank_pin_hash text,
  bank_pin_value text,
  withdrawal_code_hash text,
  withdrawal_status text DEFAULT 'pending',
  priority_updated_at timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.application_status_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  actor_type text NOT NULL CHECK (actor_type IN ('borrower', 'admin', 'system', 'telegram')),
  actor_user_id uuid,
  from_stage text,
  to_stage text NOT NULL,
  action text NOT NULL,
  note text,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL DEFAULT 'user',
  UNIQUE(user_id, role)
);

CREATE TABLE public.telegram_admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  telegram_user_id bigint NOT NULL UNIQUE,
  chat_id bigint NOT NULL,
  display_name text NOT NULL,
  telegram_username text,
  is_active boolean DEFAULT true,
  last_ping_message_id bigint,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.telegram_message_refs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  chat_id bigint NOT NULL,
  message_id bigint NOT NULL,
  stage text NOT NULL,
  last_signature text,
  created_at timestamp with time zone DEFAULT now(),
  UNIQUE(application_id, chat_id)
);

CREATE TABLE public.telegram_audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  telegram_user_id bigint NOT NULL,
  telegram_username text,
  admin_name text,
  stage text NOT NULL,
  action text NOT NULL,
  previous_status text,
  new_status text,
  created_at timestamp with time zone DEFAULT now()
);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;

ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.telegram_admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.telegram_message_refs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.telegram_audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view all applications" ON public.applications
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin') OR owner_id = auth.uid());

CREATE POLICY "Users can insert/update own application" ON public.applications
  FOR ALL TO authenticated
  USING (owner_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
  WITH CHECK (owner_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins and owners read status history" ON public.application_status_history
  FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin') OR
    EXISTS (SELECT 1 FROM public.applications a WHERE a.id = application_id AND a.owner_id = auth.uid())
  );

CREATE POLICY "Admins insert status history" ON public.application_status_history
  FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins read telegram_admins" ON public.telegram_admins
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins manage telegram_admins" ON public.telegram_admins
  FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins read telegram_audit_log" ON public.telegram_audit_log
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users read own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (user_id = auth.uid());

-- Enable Realtime on applications
ALTER PUBLICATION supabase_realtime ADD TABLE public.applications;