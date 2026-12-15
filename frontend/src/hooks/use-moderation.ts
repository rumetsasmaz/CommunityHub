"use client";

import { useCallback, useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";
import { useUserProfile } from "@/hooks/use-user-profile";

// Backend enum'larıyla birebir aynı (security-moderation/domain/enums)
export const REPORT_REASONS = [
  "HARASSMENT",
  "HATE_SPEECH",
  "SPAM",
  "MISINFORMATION",
  "INAPPROPRIATE_CONTENT",
  "COPYRIGHT",
  "VIOLENCE",
  "OTHER",
] as const;
export type ReportReason = (typeof REPORT_REASONS)[number];

export const REPORT_STATUSES = [
  "OPEN",
  "UNDER_REVIEW",
  "RESOLVED",
  "DISMISSED",
  "ESCALATED",
] as const;
export type ReportStatus = (typeof REPORT_STATUSES)[number];

export const BAN_ACTIONS = [
  "SUSPEND_USER",
  "BAN_USER_TEMPORARY",
  "BAN_USER_PERMANENT",
] as const;
export type BanAction = (typeof BAN_ACTIONS)[number];

export interface Report {
  id: string;
  reporterId: string;
  targetUserId?: string;
  targetContentId?: string;
  reason: ReportReason;
  description: string;
  status: ReportStatus;
  moderatorId?: string;
  resolutionNotes?: string;
  createdAt: string;
}

export interface ActiveBan {
  id: string;
  userId: string;
  action: BanAction;
  reason: string;
  moderatorId: string;
  banUntil?: string;
  createdAt: string;
}

interface Page<T> {
  items: T[];
  total: number;
}

const BASE = "/security-moderation";

/** "HATE_SPEECH" → "Hate speech" */
export function humanize(value: string): string {
  const text = value.toLowerCase().replace(/_/g, " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Backend'in döndürdüğü hata mesajını okunur hale getirir. */
export function errorMessage(err: unknown): string {
  const data = (err as { response?: { data?: { message?: string | string[] } } })
    ?.response?.data;
  if (Array.isArray(data?.message)) return data.message.join(", ");
  return data?.message || "Something went wrong. Please try again.";
}

/** Herhangi bir kullanıcının gönderiyi/kişiyi raporlaması. */
export async function createReport(input: {
  targetUserId?: string;
  targetContentId?: string;
  reason: ReportReason;
  description: string;
}): Promise<void> {
  await apiClient.post(`${BASE}/reports`, input);
}

/**
 * Moderasyon yetkisi: global ADMIN ya da SUPER_ADMIN rolü.
 * Ban koymak/kaldırmak sadece SUPER_ADMIN (backend de aynı kuralı uygular).
 */
export function useModerationRole() {
  const { profile, isLoading } = useUserProfile();
  const roles = profile?.roles ?? [];
  const isSuperAdmin = roles.includes("SUPER_ADMIN");
  return {
    isLoading: isLoading || !profile,
    canModerate: isSuperAdmin || roles.includes("ADMIN"),
    canBan: isSuperAdmin,
  };
}

export function useModeration(status: ReportStatus | "ALL", enabled: boolean) {
  const [reports, setReports] = useState<Report[]>([]);
  const [bans, setBans] = useState<ActiveBan[]>([]);
  const [names, setNames] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Rapor ve banlardaki kullanıcı id'lerini görünen isimlere çevir (herkese açık profil)
  const loadNames = useCallback(async (ids: string[]) => {
    const unique = [...new Set(ids.filter(Boolean))];
    const entries = await Promise.all(
      unique.map(async (id) => {
        try {
          const res = await apiClient.get<{ displayName: string }>(
            `/users/${id}/profile`,
          );
          return [id, res.data.displayName] as const;
        } catch {
          return [id, "Unknown user"] as const;
        }
      }),
    );
    setNames((prev) => ({ ...prev, ...Object.fromEntries(entries) }));
  }, []);

  const refresh = useCallback(async () => {
    if (!enabled) return;
    setIsLoading(true);
    setError(null);
    try {
      const [reportsRes, bansRes] = await Promise.all([
        apiClient.get<Page<Report>>(`${BASE}/reports`, {
          params: { status: status === "ALL" ? undefined : status, limit: 50 },
        }),
        apiClient.get<Page<ActiveBan>>(`${BASE}/bans`, {
          params: { limit: 50 },
        }),
      ]);
      setReports(reportsRes.data.items);
      setBans(bansRes.data.items);
      await loadNames([
        ...reportsRes.data.items.flatMap((r) => [
          r.reporterId,
          r.targetUserId ?? "",
        ]),
        ...bansRes.data.items.map((b) => b.userId),
      ]);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, [enabled, status, loadNames]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const resolveReport = async (reportId: string, resolutionNotes: string) => {
    await apiClient.post(`${BASE}/reports/${reportId}/resolve`, {
      resolutionNotes,
    });
    await refresh();
  };

  const banUser = async (
    userId: string,
    action: BanAction,
    reason: string,
    banUntil?: string,
  ) => {
    await apiClient.post(`${BASE}/users/${userId}/ban`, {
      action,
      reason,
      ...(action === "BAN_USER_PERMANENT" ? {} : { banUntil }),
    });
    await refresh();
  };

  const unbanUser = async (userId: string, reason: string) => {
    await apiClient.post(`${BASE}/users/${userId}/unban`, { reason });
    await refresh();
  };

  return {
    reports,
    bans,
    names,
    isLoading,
    error,
    refresh,
    resolveReport,
    banUser,
    unbanUser,
  };
}
