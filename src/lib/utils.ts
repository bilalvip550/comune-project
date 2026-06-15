import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  try {
    return format(new Date(dateStr), "dd MMMM yyyy", { locale: ar });
  } catch {
    return dateStr;
  }
}

export function formatDateTime(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  try {
    return format(new Date(dateStr), "dd MMMM yyyy - HH:mm", { locale: ar });
  } catch {
    return dateStr;
  }
}

export function formatBudget(budget: number | null | undefined): string {
  if (budget == null) return "—";
  return new Intl.NumberFormat("ar-MA", {
    style: "currency",
    currency: "MAD",
    minimumFractionDigits: 2,
  }).format(budget);
}

export function formatNumber(num: number | null | undefined): string {
  if (num == null) return "—";
  return new Intl.NumberFormat("ar-MA").format(num);
}

export function getHijriDate(): string {
  try {
    return new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date());
  } catch {
    return "";
  }
}

export function getGregorianDate(): string {
  return format(new Date(), "EEEE dd MMMM yyyy", { locale: ar });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function generateComplaintReference(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `FBS-${year}-${random}`;
}

export function validateMoroccanPhone(phone: string): boolean {
  const cleaned = phone.replace(/\s/g, "");
  return /^(?:\+212|0)[5-7]\d{8}$/.test(cleaned);
}

export function getPublicUrl(bucket: string, path: string): string {
  if (!path) return "";
  // If the path already starts with /uploads, return it, otherwise prepend
  return path.startsWith("/") ? path : `/uploads/${path}`;
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + "…";
}
