"use client";

import { useState, useEffect, useCallback } from "react";
import { apiClient } from "@/lib/api-client";
import type { Meeting, AgendaItem } from "@/hooks/use-meetings";

export type ResourceType = "link" | "document" | "presentation" | "wiki" | "other";
export type RsvpChoice = "going" | "not_going" | "maybe";
export type NoteType = "note" | "decision" | "action_item";

export interface MeetingResource {
  id: string;
  title: string;
  url: string;
  type: ResourceType;
  description?: string | null;
  uploadedBy: string;
}

export interface RsvpResponse {
  id: string;
  userId: string;
  status: RsvpChoice | "no_response";
  notes?: string | null;
  respondedAt: string;
}

export interface AttendanceRecord {
  id: string;
  meetingId: string;
  userId: string;
  attended: boolean;
  joinedAt?: string | null;
  leftAt?: string | null;
  durationMinutes?: number | null;
}

export interface MeetingNoteItem {
  id: string;
  title: string;
  content: string;
  noteType: NoteType;
  createdBy: string;
  createdAt?: string;
}

// Bazı meeting endpoint'leri domain nesnesini olduğu gibi döndürüyor:
// { _id, _createdAt, props: {...} }. Bu fonksiyon onu düz bir nesneye çevirir.
// Zaten düz gelen veriye dokunmaz.
type Raw = { _id?: string; _createdAt?: string; props?: Record<string, unknown> } & Record<string, unknown>;

export function unwrapEntity<T>(raw: unknown): T {
  const r = raw as Raw;
  if (r && typeof r === "object" && r.props && typeof r.props === "object") {
    return { id: r._id, createdAt: r._createdAt, ...r.props } as T;
  }
  return raw as T;
}

const unwrapList = <T,>(data: unknown): T[] =>
  Array.isArray(data) ? data.map((d) => unwrapEntity<T>(d)) : [];

// Tek bir toplantının detay sayfası için tüm verileri getirir ve değiştirir.
export function useMeetingDetail(meetingId: string | undefined) {
  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [agenda, setAgenda] = useState<AgendaItem[]>([]);
  const [resources, setResources] = useState<MeetingResource[]>([]);
  const [rsvps, setRsvps] = useState<RsvpResponse[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [notes, setNotes] = useState<MeetingNoteItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const base = `/meetings/${meetingId}`;

  // İlk yüklemede isLoading true; sonraki yenilemelerde sayfa iskelete dönmesin.
  const load = useCallback(async () => {
    if (!meetingId) return;
    setError(null);
    try {
      const meetingRes = await apiClient.get<Meeting>(base);
      setMeeting(meetingRes.data);
    } catch (err) {
      console.error("Failed to load meeting", err);
      setError("Could not load this meeting.");
      setIsLoading(false);
      return;
    }

    // Bölümlerden biri hata verse bile diğerleri gösterilsin.
    const [a, r, v, t, n] = await Promise.allSettled([
      apiClient.get(`${base}/agenda`),
      apiClient.get(`${base}/resources`),
      apiClient.get(`${base}/rsvp`),
      apiClient.get(`${base}/attendance`),
      apiClient.get(`${base}/notes`),
    ]);
    if (a.status === "fulfilled") setAgenda(unwrapList<AgendaItem>(a.value.data));
    if (r.status === "fulfilled") setResources(unwrapList<MeetingResource>(r.value.data));
    if (v.status === "fulfilled") setRsvps(unwrapList<RsvpResponse>(v.value.data));
    if (t.status === "fulfilled") setAttendance(unwrapList<AttendanceRecord>(t.value.data));
    if (n.status === "fulfilled") setNotes(unwrapList<MeetingNoteItem>(n.value.data));
    setIsLoading(false);
  }, [meetingId, base]);

  useEffect(() => {
    load();
  }, [load]);

  // ── Gündem ──
  const addAgendaItem = async (title: string) => {
    // Backend her madde için bir sıra numarası (order) istiyor: listenin sonuna ekle.
    await apiClient.post(`${base}/agenda`, { title, order: agenda.length });
    await load();
  };
  const updateAgendaItem = async (agendaId: string, title: string) => {
    await apiClient.put(`/meetings/agenda/${agendaId}`, { title });
    await load();
  };
  const deleteAgendaItem = async (agendaId: string) => {
    await apiClient.delete(`/meetings/agenda/${agendaId}`);
    await load();
  };

  // ── Kaynaklar ──
  const addResource = async (dto: { title: string; url: string; type: ResourceType; description?: string }) => {
    await apiClient.post(`${base}/resources`, dto);
    await load();
  };
  const updateResource = async (resourceId: string, dto: Partial<{ title: string; url: string; type: ResourceType; description: string }>) => {
    await apiClient.put(`/meetings/resources/${resourceId}`, dto);
    await load();
  };
  const deleteResource = async (resourceId: string) => {
    await apiClient.delete(`/meetings/resources/${resourceId}`);
    await load();
  };

  // ── RSVP ve katılım ──
  const submitRsvp = async (status: RsvpChoice) => {
    await apiClient.post(`${base}/rsvp`, { status });
    await load();
  };
  const checkIn = async () => {
    await apiClient.post(`${base}/attendance/checkin`);
    await load();
  };
  const checkOut = async () => {
    await apiClient.post(`${base}/attendance/checkout`);
    await load();
  };

  // ── Notlar ──
  const addNote = async (dto: { title: string; content: string; noteType: NoteType }) => {
    await apiClient.post(`${base}/notes`, dto);
    await load();
  };
  const updateNote = async (noteId: string, dto: Partial<{ title: string; content: string }>) => {
    await apiClient.put(`/meetings/notes/${noteId}`, dto);
    await load();
  };
  const deleteNote = async (noteId: string) => {
    await apiClient.delete(`/meetings/notes/${noteId}`);
    await load();
  };
  const convertNoteToTask = async (noteId: string) => {
    const res = await apiClient.post(`/meetings/notes/${noteId}/convert-to-task`);
    await load();
    return res.data;
  };

  return {
    meeting, agenda, resources, rsvps, attendance, notes,
    isLoading, error, reload: load,
    addAgendaItem, updateAgendaItem, deleteAgendaItem,
    addResource, updateResource, deleteResource,
    submitRsvp, checkIn, checkOut,
    addNote, updateNote, deleteNote, convertNoteToTask,
  };
}

// Kullanıcının kendi katılım geçmişi (GET /meetings/attendance/history).
export function useAttendanceHistory() {
  const [history, setHistory] = useState<AttendanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get("/meetings/attendance/history")
      .then((res) => setHistory(unwrapList<AttendanceRecord>(res.data)))
      .catch((err) => console.error("Failed to load attendance history", err))
      .finally(() => setIsLoading(false));
  }, []);

  return { history, isLoading };
}
