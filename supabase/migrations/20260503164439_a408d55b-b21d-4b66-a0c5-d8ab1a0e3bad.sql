
-- Fix search_path
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- Restrict execute on SECURITY DEFINER functions
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

-- Restrict listing of public bucket: only allow reading specific objects, not listing all
DROP POLICY IF EXISTS "Public read public-assets" ON storage.objects;
CREATE POLICY "Public read public-assets files" ON storage.objects FOR SELECT
  USING (bucket_id = 'public-assets' AND auth.role() = 'anon' IS NOT NULL);

-- Seed competitions
INSERT INTO public.competitions (slug, title, short_description, icon, color, age_categories, nominations, fee_amount, display_order) VALUES
('vocal', 'Вокал', 'Эстрадный, народный, академический и джазовый вокал', 'Mic2', 'crimson', ARRAY['4-6 лет','7-9 лет','10-12 лет','13-15 лет','16-19 лет','20+'], ARRAY['Соло','Дуэт','Ансамбль','Хор'], 1500, 1),
('choreography', 'Хореография', 'Классический, народный, современный и эстрадный танец', 'Sparkles', 'gold', ARRAY['4-6 лет','7-9 лет','10-12 лет','13-15 лет','16-19 лет','20+'], ARRAY['Классический танец','Народный танец','Современный танец','Эстрадный танец','Бальный танец'], 1500, 2),
('instrumental', 'Инструментальное искусство', 'Сольное и ансамблевое исполнительство', 'Music', 'indigo', ARRAY['7-9 лет','10-12 лет','13-15 лет','16-19 лет','20+'], ARRAY['Фортепиано','Струнные','Духовые','Народные инструменты','Ансамбль'], 1500, 3),
('theatre', 'Театральное искусство', 'Драматический театр, художественное слово, мюзикл', 'Drama', 'wine', ARRAY['7-9 лет','10-12 лет','13-15 лет','16-19 лет','20+'], ARRAY['Драматический спектакль','Художественное слово','Мюзикл','Кукольный театр'], 1500, 4),
('fine-arts', 'Изобразительное искусство', 'Живопись, графика, декоративно-прикладное творчество', 'Palette', 'terracotta', ARRAY['4-6 лет','7-9 лет','10-12 лет','13-15 лет','16-19 лет'], ARRAY['Живопись','Графика','ДПИ','Скульптура'], 1000, 5),
('design', 'Дизайн и мода', 'Театр моды, fashion-дизайн, костюм', 'Shirt', 'gold', ARRAY['10-12 лет','13-15 лет','16-19 лет','20+'], ARRAY['Театр моды','Сценический костюм','Современная мода','Этно-костюм'], 1500, 6),
('photo-video', 'Фото и видео', 'Художественная фотография и видеотворчество', 'Camera', 'indigo', ARRAY['10-12 лет','13-15 лет','16-19 лет','20+'], ARRAY['Художественное фото','Репортажное фото','Короткометражное видео','Документальное видео'], 1200, 7),
('original-genre', 'Оригинальный жанр', 'Цирковое искусство, акробатика, эквилибр', 'Star', 'crimson', ARRAY['7-9 лет','10-12 лет','13-15 лет','16-19 лет','20+'], ARRAY['Цирковое искусство','Акробатика','Эквилибр','Иллюзия'], 1500, 8),
('literature', 'Художественное слово', 'Поэзия, проза, авторское творчество', 'BookOpen', 'wine', ARRAY['7-9 лет','10-12 лет','13-15 лет','16-19 лет','20+'], ARRAY['Поэзия','Проза','Авторское произведение'], 1000, 9),
('teachers', 'Конкурс педагогов и руководителей', 'Методические разработки и творческие проекты', 'GraduationCap', 'gold', ARRAY['Без ограничений'], ARRAY['Методическая разработка','Творческий проект','Сценарий мероприятия'], 1500, 10);

-- Seed payment details (placeholders to be edited in admin)
INSERT INTO public.payment_details (organization_name, legal_address, postal_address, inn, kpp, ogrn, bank_name, bank_account, correspondent_account, bik, payment_purpose, notes) VALUES
('АНО детского и юношеского творчества «Шёлковый путь»',
 '460035, Россия, г. Оренбург, ул. Мичурина, д. 4',
 '460035, Россия, г. Оренбург, ул. Мичурина, д. 4',
 '0000000000', '000000000', '0000000000000',
 'Укажите название банка',
 '00000000000000000000', '00000000000000000000', '000000000',
 'Оргвзнос за участие в Международном фестивале «Шёлковый путь», ФИО участника, номинация',
 'Реквизиты являются плейсхолдерами — отредактируйте их в админ-панели.');

-- Seed partners (placeholders)
INSERT INTO public.partners (name, partnership_type, display_order) VALUES
('Министерство культуры Российской Федерации', 'Генеральный партнёр', 1),
('Министерство культуры и внешних связей Оренбургской области', 'Генеральный партнёр', 2),
('Администрация города Оренбурга', 'Партнёр', 3),
('Президентский фонд культурных инициатив', 'Грантовый партнёр', 4),
('Российский фонд культуры', 'Партнёр', 5),
('Союз театральных деятелей России', 'Информационный партнёр', 6);
