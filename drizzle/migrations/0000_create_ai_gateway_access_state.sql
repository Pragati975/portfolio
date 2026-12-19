CREATE TABLE public.ai_gateway_access_state (
  state_id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (state_id = 1),
  paused BOOLEAN NOT NULL DEFAULT FALSE,
  reason TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT ALL ON public.ai_gateway_access_state TO service_role;
ALTER TABLE public.ai_gateway_access_state ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role manages AI gateway access state"
  ON public.ai_gateway_access_state
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);