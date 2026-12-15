"use client";

import { useState, useEffect, useCallback } from "react";
import { apiClient } from "@/lib/api-client";

export type ClubVisibility = "PUBLIC" | "PRIVATE";
export type MembershipStatus = "PENDING" | "APPROVED" | "REJECTED" | "REMOVED";
export type AnnouncementScope = "CLUB_ONLY" | "PUBLIC";

export interface Club {
  id: string;
  name: string;
  description: string;
  logoUrl?: string;
  visibility: ClubVisibility;
  leaders: string[];
  manifesto?: string;
  slackUrl?: string;
  discordUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClubMember {
  id: string;
  clubId: string;
  userId: string;
  roleId: string;
  status: MembershipStatus;
  joinedAt?: string;
  appliedAt?: string;
}

export interface ClubAnnouncement {
  id: string;
  clubId: string;
  authorId: string;
  title: string;
  content: string;
  scope: AnnouncementScope;
  isPinned: boolean;
  createdAt: string;
}

export interface CreateClubInput {
  name: string;
  description: string;
  visibility?: ClubVisibility;
}

export interface CreateAnnouncementInput {
  title: string;
  content: string;
  scope: AnnouncementScope;
  isPinned?: boolean;
}

// Kulüp listesi: GET /clubs ve POST /clubs
export function useClubs() {
  const [clubs, setClubs] = useState<Club[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchClubs = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get<Club[]>("/clubs");
      setClubs(response.data);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch clubs", err);
      setError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClubs();
  }, [fetchClubs]);

  const createClub = async (input: CreateClubInput) => {
    const response = await apiClient.post<{ id: string }>("/clubs", input);
    await fetchClubs();
    return response.data.id;
  };

  return { clubs, isLoading, error, createClub, refetch: fetchClubs };
}

// Tek kulüp: detay, üyeler, duyurular, başvuru ve onay
export function useClub(clubId: string, currentUserId?: string) {
  const [club, setClub] = useState<Club | null>(null);
  const [members, setMembers] = useState<ClubMember[]>([]);
  const [announcements, setAnnouncements] = useState<ClubAnnouncement[]>([]);
  const [pending, setPending] = useState<ClubMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchAll = useCallback(async () => {
    if (!clubId) return;
    try {
      setIsLoading(true);
      const [clubRes, membersRes, announcementsRes] = await Promise.all([
        apiClient.get<Club>(`/clubs/${clubId}`),
        apiClient.get<ClubMember[]>(`/clubs/${clubId}/members`),
        apiClient.get<ClubAnnouncement[]>(`/clubs/${clubId}/announcements`),
      ]);
      setClub(clubRes.data);
      setMembers(membersRes.data);
      setAnnouncements(announcementsRes.data);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch club", err);
      setError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  }, [clubId]);

  // Lider mi? Kulübün leaders listesinde bizim id'miz var mı?
  const isLeader = !!currentUserId && !!club?.leaders.includes(currentUserId);

  // Bekleyen başvurular sadece lider için (backend clubs:manage istiyor)
  const fetchPending = useCallback(async () => {
    if (!clubId || !isLeader) return;
    try {
      const response = await apiClient.get<ClubMember[]>(
        `/clubs/${clubId}/pending-applications`,
      );
      setPending(response.data);
    } catch (err) {
      console.error("Failed to fetch pending applications", err);
    }
  }, [clubId, isLeader]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  useEffect(() => {
    fetchPending();
  }, [fetchPending]);

  const apply = async () => {
    await apiClient.post(`/clubs/${clubId}/apply`);
    await fetchAll();
  };

  const approve = async (memberId: string) => {
    await apiClient.post(`/clubs/${clubId}/members/${memberId}/approve`);
    await Promise.all([fetchAll(), fetchPending()]);
  };

  const createAnnouncement = async (input: CreateAnnouncementInput) => {
    await apiClient.post(`/clubs/${clubId}/announcements`, input);
    await fetchAll();
  };

  return {
    club,
    members,
    announcements,
    pending,
    isLeader,
    isLoading,
    error,
    apply,
    approve,
    createAnnouncement,
    refetch: fetchAll,
  };
}
