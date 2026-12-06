-- Anonyme Landing-Funnel-Events (Demo-Zähler, SiFa-Video, Session-Funnel).
-- Keine personenbezogenen Felder, kein IP-Speicher; nur service_role schreibt.

CREATE TABLE IF NOT EXISTS public.landing_funnel_events (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event        TEXT NOT NULL,
  page_path    TEXT NOT NULL,
  occurred_at  TIMESTAMPTZ NOT NULL,
  is_internal  BOOLEAN NOT NULL DEFAULT false,
  session_id   TEXT,
  device_type  TEXT,
  meta         JSONB,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT landing_funnel_events_event_chk CHECK (
    event IN (
      'dropzone_upload',
      'quick_example',
      'landing_view',
      'dropzone_interaction',
      'overlay_cta_click',
      'mobile_lead_submitted',
      'ba_draft_lead_submitted',
      'article_cta_click',
      'sifa_video_play',
      'sifa_video_chapter_click',
      'sifa_video_cta_click'
    )
  ),
  CONSTRAINT landing_funnel_events_device_type_chk CHECK (
    device_type IS NULL OR device_type IN ('mobile', 'desktop')
  ),
  CONSTRAINT landing_funnel_events_page_path_len_chk CHECK (char_length(page_path) <= 512),
  CONSTRAINT landing_funnel_events_session_id_len_chk CHECK (
    session_id IS NULL OR char_length(session_id) <= 64
  )
);

CREATE INDEX IF NOT EXISTS landing_funnel_events_occurred_at_idx
  ON public.landing_funnel_events (occurred_at DESC);

CREATE INDEX IF NOT EXISTS landing_funnel_events_demo_counter_idx
  ON public.landing_funnel_events (event, is_internal, occurred_at DESC)
  WHERE event IN ('dropzone_upload', 'quick_example');

CREATE INDEX IF NOT EXISTS landing_funnel_events_sifa_video_play_idx
  ON public.landing_funnel_events (is_internal, occurred_at DESC)
  WHERE event = 'sifa_video_play';

ALTER TABLE public.landing_funnel_events ENABLE ROW LEVEL SECURITY;

COMMENT ON TABLE public.landing_funnel_events IS
  'Anonyme Landing-Funnel-Events (API public/funnel-events). SiFa-Video: sifa_video_play (ein Event pro Tab-Ladevorgang beim ersten Play).';

CREATE OR REPLACE VIEW public.landing_demo_counter_24h AS
SELECT
  event,
  is_internal,
  COUNT(*)::INTEGER AS event_count
FROM public.landing_funnel_events
WHERE event IN ('dropzone_upload', 'quick_example')
  AND occurred_at >= (now() AT TIME ZONE 'utc') - INTERVAL '24 hours'
GROUP BY event, is_internal
ORDER BY event, is_internal;

COMMENT ON VIEW public.landing_demo_counter_24h IS
  'Aggregat letzte 24h: dropzone_upload vs quick_example, intern vs extern.';

CREATE OR REPLACE VIEW public.landing_sifa_video_play_stats AS
SELECT
  is_internal,
  COUNT(*)::INTEGER AS play_count
FROM public.landing_funnel_events
WHERE event = 'sifa_video_play'
  AND page_path LIKE '/sifa-einblick%'
GROUP BY is_internal
ORDER BY is_internal;

COMMENT ON VIEW public.landing_sifa_video_play_stats IS
  'SiFa-Einblick: Anzahl Video-Starts (sifa_video_play) nach intern/extern, gesamt seit Migration.';

CREATE OR REPLACE VIEW public.landing_sifa_video_play_24h AS
SELECT
  is_internal,
  COUNT(*)::INTEGER AS play_count
FROM public.landing_funnel_events
WHERE event = 'sifa_video_play'
  AND page_path LIKE '/sifa-einblick%'
  AND occurred_at >= (now() AT TIME ZONE 'utc') - INTERVAL '24 hours'
GROUP BY is_internal
ORDER BY is_internal;

COMMENT ON VIEW public.landing_sifa_video_play_24h IS
  'SiFa-Einblick: Video-Starts in den letzten 24 Stunden (UTC), intern vs extern.';