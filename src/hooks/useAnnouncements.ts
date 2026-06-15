"use client";

import useSWR from "swr";
import type { Announcement } from "@/lib/db/types";

async function fetchAnnouncements(): Promise<Announcement[]> {
  const res = await fetch("/api/announcements");
  const data = await res.json();
  return data.announcements ?? [];
}

export function useAnnouncements() {
  const { data, error, isLoading } = useSWR("announcements", fetchAnnouncements, {
    refreshInterval: 60000,
  });

  return {
    announcements: data ?? [],
    isLoading,
    isError: !!error,
  };
}
