-- 1. CHARITIES (create first, users FK depends on it)
CREATE TABLE charities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  website TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. USERS (extends Supabase auth.users)
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'subscriber' CHECK (role IN ('subscriber', 'admin')),
  subscription_status TEXT DEFAULT 'inactive' CHECK (subscription_status IN ('active','inactive','lapsed','cancelled')),
  subscription_plan TEXT CHECK (subscription_plan IN ('monthly','yearly')),
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  charity_id UUID REFERENCES charities(id),
  charity_contribution_pct INT DEFAULT 10 CHECK (charity_contribution_pct BETWEEN 10 AND 100),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. SCORES
CREATE TABLE scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  score INT NOT NULL CHECK (score BETWEEN 1 AND 45),
  scored_at DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. DRAWS
CREATE TABLE draws (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  month INT NOT NULL CHECK (month BETWEEN 1 AND 12),
  year INT NOT NULL,
  drawn_numbers INT[] NOT NULL,
  status TEXT DEFAULT 'simulation' CHECK (status IN ('simulation','published')),
  jackpot_amount NUMERIC(10,2) DEFAULT 0,
  jackpot_carried_forward NUMERIC(10,2) DEFAULT 0,
  algorithm_type TEXT DEFAULT 'random' CHECK (algorithm_type IN ('random','weighted_least','weighted_most')),
  subscriber_count INT DEFAULT 0,
  total_pool NUMERIC(10,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(month, year)
);

-- 5. DRAW ENTRIES
CREATE TABLE draw_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draw_id UUID NOT NULL REFERENCES draws(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user_scores INT[] NOT NULL,
  match_count INT DEFAULT 0 CHECK (match_count BETWEEN 0 AND 5),
  prize_tier TEXT DEFAULT 'none' CHECK (prize_tier IN ('none','three_match','four_match','five_match')),
  prize_amount NUMERIC(10,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(draw_id, user_id)
);

-- 6. WINNERS
CREATE TABLE winners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draw_entry_id UUID NOT NULL REFERENCES draw_entries(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id),
  draw_id UUID NOT NULL REFERENCES draws(id),
  proof_url TEXT,
  verification_status TEXT DEFAULT 'pending' CHECK (verification_status IN ('pending','approved','rejected')),
  payout_status TEXT DEFAULT 'pending' CHECK (payout_status IN ('pending','paid')),
  admin_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 7. CHARITY EVENTS
CREATE TABLE charity_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  charity_id UUID NOT NULL REFERENCES charities(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  event_date DATE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- TRIGGER: Keep max 5 scores per user (delete oldest when 6th is added)
CREATE OR REPLACE FUNCTION enforce_max_scores()
RETURNS TRIGGER AS $$
BEGIN
  DELETE FROM scores
  WHERE id IN (
    SELECT id FROM scores
    WHERE user_id = NEW.user_id
    ORDER BY scored_at ASC
    LIMIT GREATEST(0, (SELECT COUNT(*) FROM scores WHERE user_id = NEW.user_id) - 5)
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER max_scores_trigger
AFTER INSERT ON scores
FOR EACH ROW EXECUTE FUNCTION enforce_max_scores();

-- TRIGGER: Auto-update winners.updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER winners_updated_at
BEFORE UPDATE ON winners
FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ROW LEVEL SECURITY
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE draws ENABLE ROW LEVEL SECURITY;
ALTER TABLE draw_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE winners ENABLE ROW LEVEL SECURITY;
ALTER TABLE charities ENABLE ROW LEVEL SECURITY;
ALTER TABLE charity_events ENABLE ROW LEVEL SECURITY;

-- RLS POLICIES: users can only see/edit their own data
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can view own scores" ON scores FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own scores" ON scores FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own scores" ON scores FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own scores" ON scores FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "Users can view own entries" ON draw_entries FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view own wins" ON winners FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can upload proof" ON winners FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Anyone can view charities" ON charities FOR SELECT USING (true);
CREATE POLICY "Anyone can view charity events" ON charity_events FOR SELECT USING (true);
CREATE POLICY "Users can view draws" ON draws FOR SELECT USING (status = 'published' OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'));
