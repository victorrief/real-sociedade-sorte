-- Enable Row Level Security
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE raffles ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert into participants (public raffle entry)
CREATE POLICY "Anyone can insert participants"
  ON participants
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Policy: Anyone can read participants (needed for raffle)
CREATE POLICY "Anyone can read participants"
  ON participants
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Policy: Anyone can insert raffles (admin will use service role)
CREATE POLICY "Anyone can insert raffles"
  ON raffles
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Policy: Anyone can read raffles
CREATE POLICY "Anyone can read raffles"
  ON raffles
  FOR SELECT
  TO anon, authenticated
  USING (true);
