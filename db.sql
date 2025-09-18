CREATE TABLE IF NOT EXISTS public.locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users (id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  address text,
  lat double precision,
  lng double precision,
  grid_square text, -- for radio/field ops (Maidenhead or similar)
  region text, -- e.g. Northwest Arctic, Bethel, North Slope
  status text DEFAULT 'active' CHECK (status IN ('active','inactive','archived')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Photos of the location (multiple per location)
CREATE TABLE IF NOT EXISTS public.location_photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id uuid REFERENCES public.locations (id) ON DELETE CASCADE,
  uri text NOT NULL,
  caption text,
  created_at timestamptz DEFAULT now()
);

-- Service requests for a given location
CREATE TABLE IF NOT EXISTS public.service_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id uuid REFERENCES public.locations (id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users (id) ON DELETE CASCADE,
  description text,
  status text DEFAULT 'pending' CHECK (status IN ('pending','in_progress','completed','cancelled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

