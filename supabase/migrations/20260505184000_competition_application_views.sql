-- Per-competition views for easier operational work in admin/reporting
CREATE OR REPLACE VIEW public.applications_vocal AS
SELECT * FROM public.applications WHERE competition_slug = 'vocal';

CREATE OR REPLACE VIEW public.applications_choreography AS
SELECT * FROM public.applications WHERE competition_slug = 'choreography';

CREATE OR REPLACE VIEW public.applications_instrumental AS
SELECT * FROM public.applications WHERE competition_slug = 'instrumental';

CREATE OR REPLACE VIEW public.applications_theatre AS
SELECT * FROM public.applications WHERE competition_slug = 'theatre';

CREATE OR REPLACE VIEW public.applications_fine_arts AS
SELECT * FROM public.applications WHERE competition_slug = 'fine-arts';

CREATE OR REPLACE VIEW public.applications_design AS
SELECT * FROM public.applications WHERE competition_slug = 'design';

CREATE OR REPLACE VIEW public.applications_photo_video AS
SELECT * FROM public.applications WHERE competition_slug = 'photo-video';

CREATE OR REPLACE VIEW public.applications_original_genre AS
SELECT * FROM public.applications WHERE competition_slug = 'original-genre';

CREATE OR REPLACE VIEW public.applications_literature AS
SELECT * FROM public.applications WHERE competition_slug = 'literature';

CREATE OR REPLACE VIEW public.applications_teachers AS
SELECT * FROM public.applications WHERE competition_slug = 'teachers';
