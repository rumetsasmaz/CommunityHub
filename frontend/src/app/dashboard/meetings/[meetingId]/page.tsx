"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { format, parseISO } from "date-fns";
import {
  ArrowLeft, CalendarDays, Clock, Link2, Trash2, ListChecks, FileText,
  Users, LogIn, LogOut, CheckSquare, Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useMeetingDetail, useAttendanceHistory,
  type ResourceType, type RsvpChoice, type NoteType,
} from "@/hooks/use-meeting-detail";
import { formatUserHandle } from "@/lib/formatters";

const messageOf = (err: unknown, fallback: string) =>
  (axios.isAxiosError(err) ? err.response?.data?.message?.toString() : undefined) || fallback;

const RSVP_LABELS: Record<RsvpChoice, string> = {
  going: "Going",
  maybe: "Maybe",
  not_going: "Not going",
};

const card = "bg-white border-4 border-black rounded-base shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-5";
const input = "w-full border-2 border-black rounded-base px-3 py-2 text-sm";

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className={card}>
      <h2 className="flex items-center gap-2 font-black uppercase text-lg mb-4">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function MeetingDetailPage() {
  const params = useParams<{ meetingId: string }>();
  const meetingId = params?.meetingId;
  const { data: session } = useSession();
  const currentUserId = session?.user?.id;
  const d = useMeetingDetail(meetingId);
  const { history } = useAttendanceHistory();

  const [actionError, setActionError] = useState<string | null>(null);
  const [agendaTitle, setAgendaTitle] = useState("");
  const [resForm, setResForm] = useState({ title: "", url: "", type: "link" as ResourceType });
  const [noteForm, setNoteForm] = useState({ title: "", content: "", noteType: "note" as NoteType });
  const [info, setInfo] = useState<string | null>(null);

  // Her butonda aynı kalıp: hatayı temizle, işi yap, hata olursa göster.
  const run = async (fn: () => Promise<unknown>, fallback: string, success?: string) => {
    setActionError(null);
    setInfo(null);
    try {
      await fn();
      if (success) setInfo(success);
    } catch (err) {
      setActionError(messageOf(err, fallback));
    }
  };

  if (d.isLoading) {
    return (
      <div className="max-w-5xl mx-auto p-6 space-y-4">
        <Skeleton className="h-32 border-4 border-black rounded-base" />
        <Skeleton className="h-48 border-4 border-black rounded-base" />
      </div>
    );
  }

  if (d.error || !d.meeting) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <div className={`${card} text-center font-bold`}>{d.error || "Meeting not found."}</div>
      </div>
    );
  }

  const m = d.meeting;
  const start = parseISO(m.startTime);
  const myRsvp = d.rsvps.find((r) => r.userId === currentUserId)?.status;
  const myAttendance = d.attendance.find((a) => a.userId === currentUserId);

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
      <Link href="/dashboard/calendar" className="inline-flex items-center gap-1 font-bold text-sm hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to calendar
      </Link>

      {/* Başlık */}
      <div className={card}>
        <h1 className="text-3xl font-black uppercase tracking-tight">{m.title}</h1>
        {m.description && <p className="mt-2 text-gray-700">{m.description}</p>}
        <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold">
          <span className="flex items-center gap-1"><CalendarDays className="h-4 w-4" />{format(start, "PPP")}</span>
          <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{format(start, "p")} · {m.duration} min</span>
          {m.meetingUrl && (
            <a href={m.meetingUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 underline">
              <Link2 className="h-4 w-4" />Join link
            </a>
          )}
        </div>
      </div>

      {actionError && (
        <p role="alert" className="border-2 border-black bg-red-100 rounded-base px-4 py-2 font-bold text-sm">{actionError}</p>
      )}
      {info && (
        <p className="border-2 border-black bg-emerald-100 rounded-base px-4 py-2 font-bold text-sm">{info}</p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RSVP */}
        <Section title="RSVP" icon={<Users className="h-5 w-5" />}>
          <div className="flex flex-wrap gap-2 mb-4">
            {(Object.keys(RSVP_LABELS) as RsvpChoice[]).map((s) => (
              <Button
                key={s}
                size="sm"
                variant={myRsvp === s ? "default" : "neutral"}
                onClick={() => run(() => d.submitRsvp(s), "Could not save your RSVP.")}
              >
                {RSVP_LABELS[s]}
              </Button>
            ))}
          </div>
          {d.rsvps.length === 0 ? (
            <p className="text-sm text-gray-500">No responses yet.</p>
          ) : (
            <ul className="space-y-1 text-sm">
              {d.rsvps.map((r) => (
                <li key={r.id} className="flex justify-between">
                  <Link href={`/users/${r.userId}`} className="hover:underline">{formatUserHandle(r.userId)}</Link>
                  <span className="font-bold uppercase">{r.status.replace("_", " ")}</span>
                </li>
              ))}
            </ul>
          )}
        </Section>

        {/* Katılım */}
        <Section title="Attendance" icon={<CheckSquare className="h-5 w-5" />}>
          <div className="flex gap-2 mb-4">
            <Button size="sm" onClick={() => run(d.checkIn, "Could not check in.")} disabled={!!myAttendance?.joinedAt && !myAttendance?.leftAt}>
              <LogIn className="h-4 w-4 mr-1" /> Check in
            </Button>
            <Button size="sm" variant="neutral" onClick={() => run(d.checkOut, "Could not check out.")} disabled={!myAttendance?.joinedAt || !!myAttendance?.leftAt}>
              <LogOut className="h-4 w-4 mr-1" /> Check out
            </Button>
          </div>
          {d.attendance.length === 0 ? (
            <p className="text-sm text-gray-500">Nobody has checked in yet.</p>
          ) : (
            <ul className="space-y-1 text-sm">
              {d.attendance.map((a) => (
                <li key={a.id} className="flex justify-between">
                  <Link href={`/users/${a.userId}`} className="hover:underline">{formatUserHandle(a.userId)}</Link>
                  <span className="text-gray-500">
                    {a.joinedAt ? format(parseISO(a.joinedAt), "p") : "-"}
                    {a.leftAt ? ` → ${format(parseISO(a.leftAt), "p")}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Section>

        {/* Gündem */}
        <Section title="Agenda" icon={<ListChecks className="h-5 w-5" />}>
          <ul className="space-y-2 mb-4">
            {d.agenda.length === 0 && <li className="text-sm text-gray-500">No agenda items.</li>}
            {d.agenda.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-2 border-2 border-black rounded-base px-3 py-2">
                <span className="text-sm font-bold">{item.title}</span>
                <button
                  aria-label="Delete agenda item"
                  onClick={() => run(() => d.deleteAgendaItem(item.id), "Could not delete the agenda item.")}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!agendaTitle.trim()) return;
              run(async () => { await d.addAgendaItem(agendaTitle.trim()); setAgendaTitle(""); }, "Could not add the agenda item.");
            }}
          >
            <input className={input} placeholder="New agenda item" value={agendaTitle} onChange={(e) => setAgendaTitle(e.target.value)} />
            <Button size="sm" type="submit"><Plus className="h-4 w-4" /></Button>
          </form>
        </Section>

        {/* Kaynaklar */}
        <Section title="Resources" icon={<Link2 className="h-5 w-5" />}>
          <ul className="space-y-2 mb-4">
            {d.resources.length === 0 && <li className="text-sm text-gray-500">No resources yet.</li>}
            {d.resources.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-2 border-2 border-black rounded-base px-3 py-2">
                <a href={r.url} target="_blank" rel="noreferrer" className="text-sm font-bold underline truncate">
                  {r.title}
                </a>
                <span className="text-xs uppercase text-gray-500">{r.type}</span>
                <button
                  aria-label="Delete resource"
                  onClick={() => run(() => d.deleteResource(r.id), "Could not delete the resource.")}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
          <form
            className="space-y-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!resForm.title.trim() || !resForm.url.trim()) return;
              run(async () => {
                await d.addResource({ ...resForm, title: resForm.title.trim(), url: resForm.url.trim() });
                setResForm({ title: "", url: "", type: "link" });
              }, "Could not add the resource. Is the URL valid?");
            }}
          >
            <input className={input} placeholder="Title" value={resForm.title} onChange={(e) => setResForm({ ...resForm, title: e.target.value })} />
            <input className={input} placeholder="https://..." value={resForm.url} onChange={(e) => setResForm({ ...resForm, url: e.target.value })} />
            <div className="flex gap-2">
              <select className={input} value={resForm.type} onChange={(e) => setResForm({ ...resForm, type: e.target.value as ResourceType })}>
                {["link", "document", "presentation", "wiki", "other"].map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <Button size="sm" type="submit">Add</Button>
            </div>
          </form>
        </Section>
      </div>

      {/* Notlar */}
      <Section title="Notes" icon={<FileText className="h-5 w-5" />}>
        <ul className="space-y-3 mb-4">
          {d.notes.length === 0 && <li className="text-sm text-gray-500">No notes yet.</li>}
          {d.notes.map((n) => (
            <li key={n.id} className="border-2 border-black rounded-base px-3 py-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-sm">
                    {n.title}
                    <span className="ml-2 text-[10px] uppercase bg-main/30 border border-black rounded px-1">{n.noteType.replace("_", " ")}</span>
                  </p>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap">{n.content}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="neutral"
                    onClick={() => run(() => d.convertNoteToTask(n.id), "Could not convert the note to a task.", "Task created. You can find it on the Classroom page.")}
                  >
                    To task
                  </Button>
                  <button aria-label="Delete note" onClick={() => run(() => d.deleteNote(n.id), "Could not delete the note.")}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <form
          className="space-y-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!noteForm.title.trim() || !noteForm.content.trim()) return;
            run(async () => {
              await d.addNote({ ...noteForm, title: noteForm.title.trim(), content: noteForm.content.trim() });
              setNoteForm({ title: "", content: "", noteType: "note" });
            }, "Could not add the note.");
          }}
        >
          <input className={input} placeholder="Note title" value={noteForm.title} onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })} />
          <textarea className={input} rows={3} placeholder="Write a note..." value={noteForm.content} onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })} />
          <div className="flex gap-2">
            <select className={input} value={noteForm.noteType} onChange={(e) => setNoteForm({ ...noteForm, noteType: e.target.value as NoteType })}>
              <option value="note">Note</option>
              <option value="decision">Decision</option>
              <option value="action_item">Action item</option>
            </select>
            <Button size="sm" type="submit">Add note</Button>
          </div>
        </form>
      </Section>

      {/* Katılım geçmişi */}
      <Section title="My attendance history" icon={<CalendarDays className="h-5 w-5" />}>
        {history.length === 0 ? (
          <p className="text-sm text-gray-500">No attendance yet.</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {history.map((h) => (
              <li key={h.id} className="flex justify-between">
                <Link href={`/dashboard/meetings/${h.meetingId}`} className="hover:underline truncate">{h.meetingId}</Link>
                <span className="text-gray-500">{h.joinedAt ? format(parseISO(h.joinedAt), "PP p") : "-"}</span>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </div>
  );
}
