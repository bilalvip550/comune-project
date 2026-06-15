import pool from "./mysql";
import type { RowDataPacket } from "mysql2";
import type {
  Announcement,
  Complaint,
  DashboardStats,
  Document,
  DocumentType,
  Member,
  News,
  NewsCategory,
  Project,
  ProjectStatus,
  Service,
} from "./types";

// MySQL boolean (TINYINT) mapping
function mapBoolean<T>(obj: RowDataPacket, keys: (keyof T)[]): T {
  const result = { ...obj } as T;
  keys.forEach((k) => {
    if (result[k] !== undefined) {
      (result as Record<string, unknown>)[k as string] = Boolean(result[k]);
    }
  });
  return result;
}

export async function getSiteSettings(): Promise<Record<string, string>> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM site_settings");
    return rows.reduce((acc, setting) => {
      acc[setting.key] = setting.value;
      return acc;
    }, {} as Record<string, string>);
  } catch (err) {
    console.error("getSiteSettings err", err);
    return {};
  }
}

export async function getActiveAnnouncements(): Promise<Announcement[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM announcements WHERE is_active = 1 AND starts_at <= NOW() AND (ends_at IS NULL OR ends_at >= NOW()) ORDER BY created_at DESC"
    );
    return rows.map(r => mapBoolean<Announcement>(r, ['is_active']));
  } catch {
    return [];
  }
}

export async function getLatestNews(limit = 8): Promise<News[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM news WHERE is_published = 1 ORDER BY published_at DESC LIMIT ?", [limit]
    );
    return rows.map(r => mapBoolean<News>(r, ['is_published', 'is_featured']));
  } catch {
    return [];
  }
}

export async function getFeaturedNews(limit = 3): Promise<News[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM news WHERE is_published = 1 AND is_featured = 1 ORDER BY published_at DESC LIMIT ?", [limit]
    );
    return rows.map(r => mapBoolean<News>(r, ['is_published', 'is_featured']));
  } catch {
    return [];
  }
}

export async function getNewsList(options: {
  category?: NewsCategory;
  page?: number;
  perPage?: number;
}): Promise<{ news: News[]; total: number }> {
  const { category, page = 1, perPage = 12 } = options;
  const offset = (page - 1) * perPage;
  
  try {
    let sql = "SELECT SQL_CALC_FOUND_ROWS * FROM news WHERE is_published = 1";
    const params: (string | number)[] = [];

    if (category) {
      sql += " AND category = ?";
      params.push(category);
    }

    sql += " ORDER BY published_at DESC LIMIT ? OFFSET ?";
    params.push(perPage, offset);
    
    const [rows] = await pool.query<RowDataPacket[]>(sql, params);
    const [countRows] = await pool.query<RowDataPacket[]>("SELECT FOUND_ROWS() as total");
    
    return {
      news: rows.map(r => mapBoolean<News>(r, ['is_published', 'is_featured'])),
      total: countRows[0].total
    };
  } catch {
    return { news: [], total: 0 };
  }
}

export async function getNewsBySlug(slug: string): Promise<News | null> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM news WHERE slug = ? AND is_published = 1 LIMIT 1", [slug]
    );
    return rows.length ? mapBoolean<News>(rows[0], ['is_published', 'is_featured']) : null;
  } catch {
    return null;
  }
}

export async function incrementNewsViews(id: string): Promise<void> {
  try {
    await pool.query("UPDATE news SET views = views + 1 WHERE id = ?", [id]);
  } catch {
    // silent fail
  }
}

export async function getRelatedNews(
  category: NewsCategory,
  excludeId: string,
  limit = 5
): Promise<News[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM news WHERE is_published = 1 AND category = ? AND id != ? ORDER BY published_at DESC LIMIT ?",
      [category, excludeId, limit]
    );
    return rows.map(r => mapBoolean<News>(r, ['is_published', 'is_featured']));
  } catch {
    return [];
  }
}

export async function getServices(): Promise<Service[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM services ORDER BY sort_order ASC");
    return rows.map(r => mapBoolean<Service>(r, ['is_online']));
  } catch {
    return [];
  }
}

export async function getProjects(status?: ProjectStatus): Promise<Project[]> {
  try {
    let sql = "SELECT * FROM projects";
    const params: ProjectStatus[] = [];
    if (status) {
      sql += " WHERE status = ?";
      params.push(status);
    }
    sql += " ORDER BY created_at DESC";
    const [rows] = await pool.query<RowDataPacket[]>(sql, params);
    return rows as Project[];
  } catch {
    return [];
  }
}

export async function getMembers(): Promise<Member[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM members WHERE is_active = 1 ORDER BY sort_order ASC"
    );
    return rows.map(r => mapBoolean<Member>(r, ['is_active']));
  } catch {
    return [];
  }
}

export async function getPresident(): Promise<Member | null> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM members WHERE role = 'president' AND is_active = 1 LIMIT 1"
    );
    return rows.length ? mapBoolean<Member>(rows[0], ['is_active']) : null;
  } catch {
    return null;
  }
}

export async function getDocuments(options?: {
  type?: DocumentType;
  year?: number;
}): Promise<Document[]> {
  try {
    let sql = "SELECT * FROM documents WHERE is_public = 1";
    const params: (DocumentType | number)[] = [];

    if (options?.type) {
      sql += " AND type = ?";
      params.push(options.type);
    }
    if (options?.year) {
      sql += " AND year = ?";
      params.push(options.year);
    }
    sql += " ORDER BY year DESC";
    const [rows] = await pool.query<RowDataPacket[]>(sql, params);
    return rows.map(r => mapBoolean<Document>(r, ['is_public']));
  } catch {
    return [];
  }
}

export async function getLatestDocumentsByType(limit = 6): Promise<Document[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM documents WHERE is_public = 1 ORDER BY year DESC LIMIT ?", [limit]
    );
    return rows.map(r => mapBoolean<Document>(r, ['is_public']));
  } catch {
    return [];
  }
}

export async function incrementDocumentDownloads(id: string): Promise<void> {
  try {
    await pool.query("UPDATE documents SET downloads = downloads + 1 WHERE id = ?", [id]);
  } catch {
    // silent fail
  }
}

export async function getComplaintByReferenceAndPhone(
  reference: string,
  phone: string
): Promise<Complaint | null> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM complaints WHERE reference = ? AND phone = ? LIMIT 1",
      [reference.toUpperCase(), phone]
    );
    return rows.length ? (rows[0] as Complaint) : null;
  } catch {
    return null;
  }
}

export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM v_dashboard_stats LIMIT 1");
    if (rows.length) {
      return {
        published_news: Number(rows[0].published_news) || 0,
        active_projects: Number(rows[0].active_projects) || 0,
        pending_complaints: Number(rows[0].pending_complaints) || 0,
        active_members: Number(rows[0].active_members) || 0,
      };
    }
    throw new Error("No stats found");
  } catch {
    return {
      published_news: 0,
      active_projects: 0,
      pending_complaints: 0,
      active_members: 0,
    };
  }
}

export async function getRecentComplaints(limit = 5): Promise<Complaint[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM complaints ORDER BY created_at DESC LIMIT ?", [limit]);
    return rows as Complaint[];
  } catch {
    return [];
  }
}

export async function getAllComplaints(): Promise<Complaint[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM complaints ORDER BY created_at DESC");
    return rows as Complaint[];
  } catch {
    return [];
  }
}

export async function getAllNewsAdmin(): Promise<News[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM news ORDER BY created_at DESC");
    return rows.map(r => mapBoolean<News>(r, ['is_published', 'is_featured']));
  } catch {
    return [];
  }
}

export async function getAllDocumentsAdmin(): Promise<Document[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM documents ORDER BY year DESC");
    return rows.map(r => mapBoolean<Document>(r, ['is_public']));
  } catch {
    return [];
  }
}

export async function getNewsById(id: string): Promise<News | null> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM news WHERE id = ? LIMIT 1", [id]);
    return rows.length ? mapBoolean<News>(rows[0], ['is_published', 'is_featured']) : null;
  } catch {
    return null;
  }
}

export async function searchNews(query: string): Promise<
  Pick<News, "id" | "title_ar" | "slug" | "category">[]
> {
  try {
    const searchTerm = `%${query}%`;
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, title_ar, slug, category FROM news WHERE is_published = 1 AND (title_ar LIKE ? OR body_ar LIKE ?) LIMIT 10",
      [searchTerm, searchTerm]
    );
    return rows as Pick<News, "id" | "title_ar" | "slug" | "category">[];
  } catch {
    return [];
  }
}
