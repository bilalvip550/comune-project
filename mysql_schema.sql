CREATE DATABASE IF NOT EXISTS fkih_ben_salah CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fkih_ben_salah;

CREATE TABLE IF NOT EXISTS admin_users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS members (
  id VARCHAR(36) PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_fr TEXT,
  role TEXT NOT NULL,
  committee TEXT,
  district TEXT,
  photo_url TEXT,
  bio_ar TEXT,
  quote_ar TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS news (
  id VARCHAR(36) PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  title_ar TEXT NOT NULL,
  title_fr TEXT,
  body_ar TEXT NOT NULL,
  body_fr TEXT,
  excerpt_ar TEXT,
  category TEXT NOT NULL,
  cover_image TEXT,
  tags JSON,
  author TEXT,
  is_published TINYINT(1) NOT NULL DEFAULT 0,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  views INTEGER NOT NULL DEFAULT 0,
  published_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
  id VARCHAR(36) PRIMARY KEY,
  title_ar TEXT NOT NULL,
  title_fr TEXT,
  description_ar TEXT,
  status TEXT NOT NULL,
  progress INTEGER NOT NULL DEFAULT 0,
  budget NUMERIC,
  location_ar TEXT,
  location_lat NUMERIC,
  location_lng NUMERIC,
  cover_image TEXT,
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS documents (
  id VARCHAR(36) PRIMARY KEY,
  title_ar TEXT NOT NULL,
  title_fr TEXT,
  type TEXT NOT NULL,
  year INTEGER NOT NULL,
  file_url TEXT NOT NULL,
  file_size INTEGER,
  downloads INTEGER NOT NULL DEFAULT 0,
  is_public TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
  id VARCHAR(36) PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_fr TEXT,
  description_ar TEXT,
  category TEXT NOT NULL,
  icon TEXT,
  duration_days INTEGER,
  requirements JSON,
  steps_ar JSON,
  is_online TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS complaints (
  id VARCHAR(36) PRIMARY KEY,
  reference VARCHAR(255) UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  cin TEXT,
  category TEXT NOT NULL,
  subject TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'pending',
  response TEXT,
  assigned_to TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS announcements (
  id VARCHAR(36) PRIMARY KEY,
  text_ar TEXT NOT NULL,
  text_fr TEXT,
  link TEXT,
  starts_at TIMESTAMP NOT NULL,
  ends_at TIMESTAMP NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS gallery (
  id VARCHAR(36) PRIMARY KEY,
  title_ar TEXT NOT NULL,
  image_url TEXT NOT NULL,
  category TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_settings (
  `key` VARCHAR(255) PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE OR REPLACE VIEW v_dashboard_stats AS
SELECT
  (SELECT COUNT(*) FROM news WHERE is_published = 1) as published_news,
  (SELECT COUNT(*) FROM projects WHERE status IN ('planned', 'in_progress')) as active_projects,
  (SELECT COUNT(*) FROM complaints WHERE status = 'pending') as pending_complaints,
  (SELECT COUNT(*) FROM members WHERE is_active = 1) as active_members;

INSERT IGNORE INTO site_settings (`key`, value) VALUES
  ('population', '205,720'),
  ('council_members', '39'),
  ('founded', '1958'),
  ('altitude', '445'),
  ('province', 'الفقيه بن صالح'),
  ('communes', '16'),
  ('projects', '67+');

INSERT IGNORE INTO services (id, name_ar, description_ar, category, icon, duration_days, requirements, steps_ar, is_online, sort_order) VALUES
(
  UUID(), 'استخراج شهادة الميلاد', 'طلب نسخة من عقد الازدياد من سجلات الحالة المدنية', 'civil_status', '📄', 1,
  '["بطاقة التعريف الوطنية", "تعبئة نموذج الطلب"]',
  '["التوجه إلى مكتب الحالة المدنية", "تقديم بطاقة التعريف الوطنية", "تعبئة نموذج الطلب", "انتظار المعالجة", "استلام الوثيقة"]',
  0, 1
),
(
  UUID(), 'عقد الزواج', 'تسجيل عقد الزواج لدى الجماعة والحصول على النسخة الرسمية', 'civil_status', '💍', 3,
  '["بطاقة التعريف الوطنية للطرفين", "شهادة الميلاد", "شهادة الطب", "عقد الزواج المحرر لدى المحكمة", "صور شمسية"]',
  '["التوجه إلى مكتب الحالة المدنية بالأوراق اللازمة", "تسليم الملف للموظف المختص", "انتظار مدة المعالجة", "استلام نسخة عقد الزواج"]',
  0, 2
),
(
  UUID(), 'شهادة الوفاة', 'استخراج وثيقة رسمية تثبت واقعة الوفاة', 'civil_status', '🪦', 1,
  '["بطاقة التعريف الوطنية للمتوفى", "شهادة الطبيب المثبتة للوفاة", "بطاقة التعريف الوطنية لمقدم الطلب"]',
  '["التوجه إلى مكتب الحالة المدنية خلال 30 يوم من الوفاة", "تقديم الوثائق المطلوبة", "استلام شهادة الوفاة"]',
  0, 3
),
(
  UUID(), 'بطاقة التعريف الوطنية', 'طلب استخراج أو تجديد بطاقة التعريف الوطنية', 'civil_status', '🪪', 7,
  '["نسخة من عقد الازدياد", "صورتان شمسيتان", "وصل أداء الرسم"]',
  '["التوجه إلى الموظف المختص", "تقديم الوثائق المطلوبة", "أخذ البصمة والصورة", "انتظار مدة الإنجاز", "استلام البطاقة"]',
  0, 4
),
(
  UUID(), 'شهادة عدم الازدواج', 'وثيقة تثبت عدم وجود زوجة أخرى للراغب في الزواج', 'civil_status', '📋', 2,
  '["بطاقة التعريف الوطنية", "طلب خطي"]',
  '["تقديم طلب خطي", "إرفاق بطاقة التعريف الوطنية", "انتظار المعالجة", "استلام الشهادة"]',
  0, 5
),
(
  UUID(), 'شهادة الحياة', 'وثيقة رسمية تثبت أن الشخص لا يزال على قيد الحياة', 'civil_status', '✅', 1,
  '["بطاقة التعريف الوطنية", "الحضور الشخصي"]',
  '["الحضور الشخصي إلى مكتب الحالة المدنية", "تقديم بطاقة التعريف الوطنية", "استلام الشهادة فوراً"]',
  0, 6
),
(
  UUID(), 'رخصة البناء', 'الحصول على الترخيص اللازم لبناء منزل أو مشروع تجاري', 'urbanism', '🏗️', 30,
  '["مخططات معمارية موقعة من مهندس معماري", "رسم الأرض (التصميم الهندسي)", "نسخة من رسم التعمير", "وصل أداء الرسم"]',
  '["إعداد الملف مع مكتب الدراسات", "إيداع الملف لدى مكتب التعمير", "انتظار دراسة الملف", "تسلم الرخصة بعد الموافقة"]',
  0, 1
),
(
  UUID(), 'رخصة الإتمام', 'شهادة رسمية تثبت أن البناء تم وفق الرخصة المسلمة', 'urbanism', '🏠', 15,
  '["رخصة البناء الأصلية", "تصريح بإتمام الأشغال"]',
  '["إيداع تصريح إتمام الأشغال", "الكشف الميداني من طرف المصالح المختصة", "تسليم شهادة الإتمام"]',
  0, 2
),
(
  UUID(), 'بطاقة RAMED', 'تسجيل في منظومة المساعدة الطبية للمعوزين', 'social', '🏥', 14,
  '["بطاقة التعريف الوطنية", "شهادة لا دخل", "صور شمسية", "استمارة التسجيل"]',
  '["التوجه إلى مكتب الشؤون الاجتماعية", "تعبئة استمارة الطلب", "إرفاق الوثائق المطلوبة", "انتظار التحقق", "استلام البطاقة"]',
  0, 1
);
