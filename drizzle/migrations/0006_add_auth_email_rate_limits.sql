CREATE TABLE public.auth_email_rate_limits (
  key_hash text PRIMARY KEY,
  window_started_at timestamptz NOT NULL DEFAULT now(),
  request_count integer NOT NULL DEFAULT 1
);

GRANT ALL ON public.auth_email_rate_limits TO service_role;

ALTER TABLE public.auth_email_rate_limits ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.consume_auth_email_rate_limit(
  _key_hash text,
  _limit integer,
  _window_seconds integer
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  _count integer;
BEGIN
  IF _limit < 1 OR _window_seconds < 60 THEN
    RAISE EXCEPTION 'Invalid rate-limit settings';
  END IF;

  DELETE FROM public.auth_email_rate_limits
  WHERE window_started_at < now() - interval '24 hours';

  INSERT INTO public.auth_email_rate_limits (key_hash, window_started_at, request_count)
  VALUES (_key_hash, now(), 1)
  ON CONFLICT (key_hash) DO UPDATE
  SET
    window_started_at = CASE
      WHEN public.auth_email_rate_limits.window_started_at + make_interval(secs => _window_seconds) <= now()
        THEN now()
        ELSE public.auth_email_rate_limits.window_started_at
    END,
    request_count = CASE
      WHEN public.auth_email_rate_limits.window_started_at + make_interval(secs => _window_seconds) <= now()
        THEN 1
        ELSE public.auth_email_rate_limits.request_count + 1
    END
  RETURNING request_count INTO _count;

  RETURN _count <= _limit;
END;
$$;

REVOKE ALL ON FUNCTION public.consume_auth_email_rate_limit(text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_auth_email_rate_limit(text, integer, integer) TO service_role;