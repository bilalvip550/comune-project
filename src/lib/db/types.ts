export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type NewsCategory =
  | "general"
  | "council"
  | "projects"
  | "events"
  | "announcements";

export type MemberRole =
  | "president"
  | "vice_president"
  | "secretary"
  | "member";

export type Committee =
  | "infrastructure"
  | "finance"
  | "urbanism"
  | "social";

export type ProjectStatus =
  | "planned"
  | "in_progress"
  | "completed"
  | "suspended";

export type DocumentType =
  | "budget"
  | "council_minutes"
  | "work_program"
  | "public_contract";

export type ServiceCategory =
  | "civil_status"
  | "urbanism"
  | "finance"
  | "social"
  | "environment"
  | "other";

export type ComplaintCategory =
  | "infrastructure"
  | "sanitation"
  | "lighting"
  | "noise"
  | "administration"
  | "other";

export type ComplaintStatus =
  | "pending"
  | "in_review"
  | "resolved"
  | "rejected";

export interface Member {
  id: string;
  name_ar: string;
  name_fr: string | null;
  role: MemberRole;
  committee: Committee | null;
  district: string | null;
  photo_url: string | null;
  bio_ar: string | null;
  quote_ar: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface News {
  id: string;
  slug: string;
  title_ar: string;
  title_fr: string | null;
  body_ar: string;
  body_fr: string | null;
  excerpt_ar: string | null;
  category: NewsCategory;
  cover_image: string | null;
  tags: string[] | null;
  author: string | null;
  is_published: boolean;
  is_featured: boolean;
  views: number;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title_ar: string;
  title_fr: string | null;
  description_ar: string | null;
  status: ProjectStatus;
  progress: number;
  budget: number | null;
  location_ar: string | null;
  location_lat: number | null;
  location_lng: number | null;
  cover_image: string | null;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
}

export interface Document {
  id: string;
  title_ar: string;
  title_fr: string | null;
  type: DocumentType;
  year: number;
  file_url: string;
  file_size: number | null;
  downloads: number;
  is_public: boolean;
  created_at: string;
}

export interface Service {
  id: string;
  name_ar: string;
  name_fr: string | null;
  description_ar: string | null;
  category: ServiceCategory;
  icon: string | null;
  duration_days: number | null;
  requirements: string[] | null;
  steps_ar: string[] | null;
  is_online: boolean;
  sort_order: number;
  created_at: string;
}

export interface Complaint {
  id: string;
  reference: string;
  full_name: string;
  phone: string;
  email: string | null;
  cin: string | null;
  category: ComplaintCategory;
  subject: string;
  description: string;
  location: string | null;
  status: ComplaintStatus;
  response: string | null;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
}

export interface Announcement {
  id: string;
  text_ar: string;
  text_fr: string | null;
  link: string | null;
  starts_at: string;
  ends_at: string | null;
  is_active: boolean;
  created_at: string;
}

export interface GalleryItem {
  id: string;
  title_ar: string;
  image_url: string;
  category: string | null;
  created_at: string;
}

export interface SiteSetting {
  key: string;
  value: string;
  updated_at: string;
}

export interface DashboardStats {
  published_news: number;
  active_projects: number;
  pending_complaints: number;
  active_members: number;
}

export interface Database {
  public: {
    Tables: {
      members: { Row: Member; Insert: Partial<Member>; Update: Partial<Member>; Relationships: [] };
      news: { Row: News; Insert: Partial<News>; Update: Partial<News>; Relationships: [] };
      projects: { Row: Project; Insert: Partial<Project>; Update: Partial<Project>; Relationships: [] };
      documents: { Row: Document; Insert: Partial<Document>; Update: Partial<Document>; Relationships: [] };
      services: { Row: Service; Insert: Partial<Service>; Update: Partial<Service>; Relationships: [] };
      complaints: { Row: Complaint; Insert: Partial<Complaint>; Update: Partial<Complaint>; Relationships: [] };
      announcements: { Row: Announcement; Insert: Partial<Announcement>; Update: Partial<Announcement>; Relationships: [] };
      gallery: { Row: GalleryItem; Insert: Partial<GalleryItem>; Update: Partial<GalleryItem>; Relationships: [] };
      site_settings: { Row: SiteSetting; Insert: Partial<SiteSetting>; Update: Partial<SiteSetting>; Relationships: [] };
    };
    Views: {
      v_dashboard_stats: { Row: DashboardStats; Relationships: [] };
    };
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
