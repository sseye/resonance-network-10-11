-- ============================================================================
-- Resonance Network - Database Setup
-- Run this in Supabase SQL Editor: https://dufagxbwuyuwtwiynrat.supabase.co
-- ============================================================================

-- Enable PostGIS extension for geography/location support
CREATE EXTENSION IF NOT EXISTS postgis;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  photo_url TEXT,
  location GEOGRAPHY(POINT),
  location_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can read own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;
DROP POLICY IF EXISTS "Users can insert own profile" ON users;

-- Users can read their own profile
CREATE POLICY "Users can read own profile"
  ON users FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  USING (auth.uid() = id);

-- Users can insert their own profile (during signup)
CREATE POLICY "Users can insert own profile"
  ON users FOR INSERT
  WITH CHECK (auth.uid() = id);

-- ============================================================================
-- Assessment Tables (for Phase 3)
-- ============================================================================

-- Assessment categories enum
DO $$ BEGIN
  CREATE TYPE assessment_category AS ENUM (
    'love_map',
    'money_flow',
    'purpose_flow',
    'mind_emotion',
    'social_resonance',
    'creative_frequency',
    'work_collaboration',
    'spiritual_compass',
    'body_vitality',
    'home_environment',
    'intellect_curiosity',
    'power_influence',
    'time_structure',
    'knowledge_learning',
    'legacy_contribution'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Assessments table
CREATE TABLE IF NOT EXISTS assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  category assessment_category NOT NULL,
  answers JSONB NOT NULL DEFAULT '[]',
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, category)
);

-- Enable RLS
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

-- Assessment policies
DROP POLICY IF EXISTS "Users can read own assessments" ON assessments;
DROP POLICY IF EXISTS "Users can insert own assessments" ON assessments;
DROP POLICY IF EXISTS "Users can update own assessments" ON assessments;

CREATE POLICY "Users can read own assessments"
  ON assessments FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own assessments"
  ON assessments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own assessments"
  ON assessments FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================================================
-- Trait Scores Table
-- ============================================================================

CREATE TABLE IF NOT EXISTS trait_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  empathy DECIMAL(5,2) DEFAULT 0,
  structure DECIMAL(5,2) DEFAULT 0,
  risk DECIMAL(5,2) DEFAULT 0,
  energy DECIMAL(5,2) DEFAULT 0,
  openness DECIMAL(5,2) DEFAULT 0,
  discipline DECIMAL(5,2) DEFAULT 0,
  focus DECIMAL(5,2) DEFAULT 0,
  creativity DECIMAL(5,2) DEFAULT 0,
  trust DECIMAL(5,2) DEFAULT 0,
  generosity DECIMAL(5,2) DEFAULT 0,
  communication DECIMAL(5,2) DEFAULT 0,
  vision DECIMAL(5,2) DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE trait_scores ENABLE ROW LEVEL SECURITY;

-- Trait scores policies
DROP POLICY IF EXISTS "Users can read own trait scores" ON trait_scores;
DROP POLICY IF EXISTS "Users can insert own trait scores" ON trait_scores;
DROP POLICY IF EXISTS "Users can update own trait scores" ON trait_scores;

CREATE POLICY "Users can read own trait scores"
  ON trait_scores FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own trait scores"
  ON trait_scores FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own trait scores"
  ON trait_scores FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================================================
-- User Reports Table
-- ============================================================================

CREATE TABLE IF NOT EXISTS user_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  insights TEXT,
  strengths JSONB DEFAULT '[]',
  growth_areas JSONB DEFAULT '[]',
  relationship_style TEXT,
  work_purpose TEXT,
  recommendations JSONB DEFAULT '[]',
  generated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE user_reports ENABLE ROW LEVEL SECURITY;

-- User reports policies
DROP POLICY IF EXISTS "Users can read own reports" ON user_reports;
DROP POLICY IF EXISTS "Users can insert own reports" ON user_reports;
DROP POLICY IF EXISTS "Users can update own reports" ON user_reports;

CREATE POLICY "Users can read own reports"
  ON user_reports FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own reports"
  ON user_reports FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reports"
  ON user_reports FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================================================
-- Matches Table (for Phase 5)
-- ============================================================================

DO $$ BEGIN
  CREATE TYPE match_status AS ENUM ('pending', 'accepted', 'rejected');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  matched_user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  compatibility_score DECIMAL(5,2) NOT NULL,
  category_scores JSONB DEFAULT '{}',
  status match_status DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, matched_user_id)
);

-- Enable RLS
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;

-- Matches policies
DROP POLICY IF EXISTS "Users can read own matches" ON matches;
DROP POLICY IF EXISTS "Users can insert own matches" ON matches;
DROP POLICY IF EXISTS "Users can update own matches" ON matches;

CREATE POLICY "Users can read own matches"
  ON matches FOR SELECT
  USING (auth.uid() = user_id OR auth.uid() = matched_user_id);

CREATE POLICY "Users can insert own matches"
  ON matches FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own matches"
  ON matches FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================================================
-- Conversations & Messages Tables (for Phase 6)
-- ============================================================================

CREATE TABLE IF NOT EXISTS conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_1_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  user_2_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  last_message_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_1_id, user_2_id),
  CHECK (user_1_id < user_2_id) -- Ensure consistent ordering
);

-- Enable RLS
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

-- Conversations policies
DROP POLICY IF EXISTS "Users can read own conversations" ON conversations;
DROP POLICY IF EXISTS "Users can insert own conversations" ON conversations;

CREATE POLICY "Users can read own conversations"
  ON conversations FOR SELECT
  USING (auth.uid() = user_1_id OR auth.uid() = user_2_id);

CREATE POLICY "Users can insert own conversations"
  ON conversations FOR INSERT
  WITH CHECK (auth.uid() = user_1_id OR auth.uid() = user_2_id);

-- Messages table
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  read_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Messages policies
DROP POLICY IF EXISTS "Users can read conversation messages" ON messages;
DROP POLICY IF EXISTS "Users can insert own messages" ON messages;
DROP POLICY IF EXISTS "Users can update message read status" ON messages;

CREATE POLICY "Users can read conversation messages"
  ON messages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM conversations
      WHERE id = conversation_id
      AND (user_1_id = auth.uid() OR user_2_id = auth.uid())
    )
  );

CREATE POLICY "Users can insert own messages"
  ON messages FOR INSERT
  WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Users can update message read status"
  ON messages FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM conversations
      WHERE id = conversation_id
      AND (user_1_id = auth.uid() OR user_2_id = auth.uid())
    )
  );

-- ============================================================================
-- Network Table (for Phase 7)
-- ============================================================================

CREATE TABLE IF NOT EXISTS network (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  connection_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, connection_id)
);

-- Enable RLS
ALTER TABLE network ENABLE ROW LEVEL SECURITY;

-- Network policies
DROP POLICY IF EXISTS "Users can read own network" ON network;
DROP POLICY IF EXISTS "Users can insert own network" ON network;
DROP POLICY IF EXISTS "Users can delete own network" ON network;

CREATE POLICY "Users can read own network"
  ON network FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own network"
  ON network FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own network"
  ON network FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================================
-- Indexes for Performance
-- ============================================================================

-- Users indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_location ON users USING GIST(location);

-- Assessments indexes
CREATE INDEX IF NOT EXISTS idx_assessments_user_id ON assessments(user_id);
CREATE INDEX IF NOT EXISTS idx_assessments_category ON assessments(category);

-- Matches indexes
CREATE INDEX IF NOT EXISTS idx_matches_user_id ON matches(user_id);
CREATE INDEX IF NOT EXISTS idx_matches_matched_user_id ON matches(matched_user_id);
CREATE INDEX IF NOT EXISTS idx_matches_status ON matches(status);

-- Conversations indexes
CREATE INDEX IF NOT EXISTS idx_conversations_user_1 ON conversations(user_1_id);
CREATE INDEX IF NOT EXISTS idx_conversations_user_2 ON conversations(user_2_id);

-- Messages indexes
CREATE INDEX IF NOT EXISTS idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at DESC);

-- Network indexes
CREATE INDEX IF NOT EXISTS idx_network_user_id ON network(user_id);
CREATE INDEX IF NOT EXISTS idx_network_connection_id ON network(connection_id);

-- ============================================================================
-- Storage Bucket for Profile Photos
-- ============================================================================

-- Create profile-photos bucket (run this separately or it may fail if bucket exists)
INSERT INTO storage.buckets (id, name, public)
VALUES ('profile-photos', 'profile-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for profile photos
DROP POLICY IF EXISTS "Users can upload their own profile photos" ON storage.objects;
DROP POLICY IF EXISTS "Profile photos are publicly readable" ON storage.objects;
DROP POLICY IF EXISTS "Users can update their own profile photos" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own profile photos" ON storage.objects;

CREATE POLICY "Users can upload their own profile photos"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'profile-photos' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Profile photos are publicly readable"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'profile-photos');

CREATE POLICY "Users can update their own profile photos"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'profile-photos' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can delete their own profile photos"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'profile-photos' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- ============================================================================
-- Success Message
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '✅ Resonance Network database setup complete!';
  RAISE NOTICE 'Tables created: users, assessments, trait_scores, user_reports, matches, conversations, messages, network';
  RAISE NOTICE 'Row Level Security enabled on all tables';
  RAISE NOTICE 'Storage bucket created for profile photos';
END $$;
