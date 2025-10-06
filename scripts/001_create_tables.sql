-- Create participants table for raffle entries
CREATE TABLE IF NOT EXISTS participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  cpf TEXT UNIQUE NOT NULL,
  instagram TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create raffles table to track all raffles performed
CREATE TABLE IF NOT EXISTS raffles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  raffle_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  winners JSONB NOT NULL,
  total_participants INTEGER NOT NULL
);

-- Create index on CPF for faster lookups
CREATE INDEX IF NOT EXISTS idx_participants_cpf ON participants(cpf);

-- Create index on raffle_date for sorting
CREATE INDEX IF NOT EXISTS idx_raffles_date ON raffles(raffle_date DESC);
