export const NEWS_CATEGORIES = {
  general: { ar: "عام", fr: "Général" },
  council: { ar: "المجلس", fr: "Conseil" },
  projects: { ar: "مشاريع", fr: "Projets" },
  events: { ar: "فعاليات", fr: "Événements" },
  announcements: { ar: "إعلانات", fr: "Annonces" },
} as const;

export type NewsCategory = keyof typeof NEWS_CATEGORIES;

export function getCategoryFromParams(
  category: string | undefined
): NewsCategory | undefined {
  if (!category || category === "all") return undefined;
  if (category in NEWS_CATEGORIES) return category as NewsCategory;
  return undefined;
}

export const MEMBER_ROLES = {
  president: { ar: "الرئيس", fr: "Président" },
  vice_president: { ar: "نائب الرئيس", fr: "Vice-président" },
  secretary: { ar: "الكاتب العام", fr: "Secrétaire" },
  member: { ar: "عضو", fr: "Membre" },
} as const;

export type MemberRole = keyof typeof MEMBER_ROLES;

export const COMMITTEES = {
  infrastructure: { ar: "البنية التحتية", fr: "Infrastructure", description: "الطرق والمرافق العامة والبنية التحتية" },
  finance: { ar: "المالية", fr: "Finances", description: "الميزانية والشؤون المالية" },
  urbanism: { ar: "التعمير", fr: "Urbanisme", description: "التخطيط العمراني ورخص البناء" },
  social: { ar: "الشؤون الاجتماعية", fr: "Affaires sociales", description: "الخدمات الاجتماعية والثقافية" },
} as const;

export type Committee = keyof typeof COMMITTEES;

export const PROJECT_STATUSES = {
  planned: { ar: "مخطط", color: "bg-gray-100 text-gray-700" },
  in_progress: { ar: "قيد التنفيذ", color: "bg-blue-100 text-blue-700" },
  completed: { ar: "مكتمل", color: "bg-green-light text-green-dark" },
  suspended: { ar: "متوقف", color: "bg-red-100 text-red-700" },
} as const;

export type ProjectStatus = keyof typeof PROJECT_STATUSES;

export const DOCUMENT_TYPES = {
  budget: { ar: "الميزانية", icon: "📊" },
  council_minutes: { ar: "محاضر المجلس", icon: "📋" },
  work_program: { ar: "برنامج العمل", icon: "📅" },
  public_contract: { ar: "الصفقات العمومية", icon: "📝" },
} as const;

export type DocumentType = keyof typeof DOCUMENT_TYPES;

export const SERVICE_CATEGORIES = {
  civil_status: { ar: "الحالة المدنية", icon: "📄" },
  urbanism: { ar: "التعمير", icon: "🏗️" },
  finance: { ar: "المالية", icon: "💰" },
  social: { ar: "الشؤون الاجتماعية", icon: "🤝" },
  environment: { ar: "البيئة", icon: "🌿" },
  other: { ar: "أخرى", icon: "📌" },
} as const;

export type ServiceCategory = keyof typeof SERVICE_CATEGORIES;

export const COMPLAINT_CATEGORIES = {
  infrastructure: { ar: "البنية التحتية" },
  sanitation: { ar: "النظافة" },
  lighting: { ar: "الإنارة" },
  noise: { ar: "الضوضاء" },
  administration: { ar: "الإدارة" },
  other: { ar: "أخرى" },
} as const;

export type ComplaintCategory = keyof typeof COMPLAINT_CATEGORIES;

export const COMPLAINT_STATUSES = {
  pending: { ar: "قيد الانتظار", color: "bg-yellow-100 text-yellow-800", icon: "⏳" },
  in_review: { ar: "قيد المعالجة", color: "bg-blue-100 text-blue-800", icon: "🔍" },
  resolved: { ar: "تم الحل", color: "bg-green-light text-green-dark", icon: "✅" },
  rejected: { ar: "مرفوض", color: "bg-red-100 text-red-800", icon: "❌" },
} as const;

export type ComplaintStatus = keyof typeof COMPLAINT_STATUSES;

export const NAV_ITEMS = [
  { label: "الرئيسية", href: "/" },
  {
    label: "المدينة",
    href: "/city",
    children: [
      { label: "نبذة عن المدينة", href: "/city" },
      { label: "لمحة تاريخية", href: "/city#history" },
      { label: "التقسيم الإداري", href: "/city#admin" },
      { label: "خريطة المدينة", href: "/city#map" },
    ],
  },
  {
    label: "المجلس الجماعي",
    href: "/council",
    children: [
      { label: "كلمة الرئيس", href: "/council#president" },
      { label: "أعضاء المجلس", href: "/council" },
      { label: "المكتب", href: "/council#bureau" },
      { label: "اللجان", href: "/council#committees" },
      { label: "مقررات المجلس", href: "/documents?type=council_minutes" },
    ],
  },
  {
    label: "الخدمات",
    href: "/services",
    children: [
      { label: "خدمات الحالة المدنية", href: "/services?category=civil_status" },
      { label: "رخص البناء", href: "/services?category=urbanism" },
      { label: "طلب وثيقة", href: "/documents" },
      { label: "تقديم شكاية", href: "/complaints/submit" },
    ],
  },
  {
    label: "الوثائق",
    href: "/documents",
    children: [
      { label: "الميزانية", href: "/documents?type=budget" },
      { label: "برنامج العمل", href: "/documents?type=work_program" },
      { label: "محاضر المجلس", href: "/documents?type=council_minutes" },
      { label: "الصفقات العمومية", href: "/documents?type=public_contract" },
    ],
  },
  { label: "المشاريع", href: "/projects" },
  { label: "الأخبار", href: "/news" },
  { label: "التواصل", href: "/#contact" },
] as const;

export const DEFAULT_CITY_STATS = {
  population: "205,720",
  council_members: "39",
  founded: "1958",
  altitude: "445",
  province: "الفقيه بن صالح",
  communes: "16",
  projects: "67+",
};

export const EXTERNAL_LINKS = {
  interior: { label: "وزارة الداخلية", url: "https://www.interieur.gov.ma" },
  communes: { label: "البوابة الوطنية للجماعات", url: "https://www.collectivites-territoriales.gov.ma" },
};

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com",
  twitter: "https://twitter.com",
  youtube: "https://youtube.com",
};
