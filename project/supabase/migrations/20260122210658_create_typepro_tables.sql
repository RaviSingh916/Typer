/*
  # TypePro Database Schema
  
  1. New Tables
    - `typing_sessions`
      - `id` (uuid, primary key) - Unique session identifier
      - `session_key` (text) - Browser-based session identifier
      - `wpm` (numeric) - Words per minute achieved
      - `accuracy` (numeric) - Accuracy percentage (0-100)
      - `challenge_type` (text) - Type of challenge (code, text, syntax)
      - `duration` (integer) - Duration in seconds
      - `code_snippet` (text) - The code/text that was typed
      - `created_at` (timestamptz) - When session was created
      
    - `personal_bests`
      - `id` (uuid, primary key) - Unique record identifier
      - `session_key` (text, unique) - Browser-based session identifier
      - `best_wpm` (numeric) - Best WPM achieved
      - `best_accuracy` (numeric) - Best accuracy achieved
      - `total_sessions` (integer) - Total number of sessions
      - `updated_at` (timestamptz) - Last updated timestamp
      
    - `ghost_data`
      - `id` (uuid, primary key) - Unique ghost identifier
      - `session_key` (text) - Browser-based session identifier
      - `challenge_type` (text) - Type of challenge
      - `typing_data` (jsonb) - Array of keypress timing data
      - `wpm` (numeric) - WPM for this ghost
      - `created_at` (timestamptz) - When ghost was created
      
  2. Security
    - Enable RLS on all tables
    - Add policies for public access (since this is a public typing app)
*/

CREATE TABLE IF NOT EXISTS typing_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_key text NOT NULL,
  wpm numeric NOT NULL DEFAULT 0,
  accuracy numeric NOT NULL DEFAULT 0,
  challenge_type text NOT NULL DEFAULT 'text',
  duration integer NOT NULL DEFAULT 0,
  code_snippet text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS personal_bests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_key text UNIQUE NOT NULL,
  best_wpm numeric NOT NULL DEFAULT 0,
  best_accuracy numeric NOT NULL DEFAULT 0,
  total_sessions integer NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ghost_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_key text NOT NULL,
  challenge_type text NOT NULL,
  typing_data jsonb NOT NULL,
  wpm numeric NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE typing_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE personal_bests ENABLE ROW LEVEL SECURITY;
ALTER TABLE ghost_data ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert typing sessions"
  ON typing_sessions FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view typing sessions"
  ON typing_sessions FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can insert personal bests"
  ON personal_bests FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view personal bests"
  ON personal_bests FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can update personal bests"
  ON personal_bests FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can insert ghost data"
  ON ghost_data FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view ghost data"
  ON ghost_data FOR SELECT
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_typing_sessions_session_key ON typing_sessions(session_key);
CREATE INDEX IF NOT EXISTS idx_ghost_data_session_key ON ghost_data(session_key, challenge_type);