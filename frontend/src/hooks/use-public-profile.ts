"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { apiClient } from "@/lib/api-client";
import type { UserProfile } from "@/hooks/use-user-profile";

export interface UserBadge {
  id: string;
  userId: string;
  type: string;
  name: string;
  description: string;
  points: number;
  createdAt: string;
}

// Başka bir kullanıcının profilini ve rozetlerini getirir.
// Not: GET /users/:id şu an sadece admin'e açık; diğer kullanıcılar 403 alır.
// Bu durumda profile null kalır, profileForbidden true olur, rozetler yine gelir.
export function usePublicProfile(userId: string | undefined) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [badges, setBadges] = useState<UserBadge[]>([]);
  const [profileForbidden, setProfileForbidden] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!userId) return;

    const fetchAll = async () => {
      setIsLoading(true);
      setError(null);
      setProfileForbidden(false);

      const [profileRes, badgesRes] = await Promise.allSettled([
        apiClient.get<UserProfile>(`/users/${userId}`),
        apiClient.get<UserBadge[]>(`/gamification/badges/${userId}`),
      ]);

      if (profileRes.status === "fulfilled") {
        setProfile(profileRes.value.data);
      } else {
        setProfile(null);
        const err = profileRes.reason;
        if (axios.isAxiosError(err) && err.response?.status === 403) {
          setProfileForbidden(true);
        } else {
          console.error("Failed to fetch user", err);
          setError(err instanceof Error ? err : new Error(String(err)));
        }
      }

      if (badgesRes.status === "fulfilled") {
        setBadges(badgesRes.value.data);
      } else {
        console.error("Failed to fetch badges", badgesRes.reason);
        setBadges([]);
      }

      setIsLoading(false);
    };

    fetchAll();
  }, [userId]);

  return { profile, badges, profileForbidden, isLoading, error };
}
