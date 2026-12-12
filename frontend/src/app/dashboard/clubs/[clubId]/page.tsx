"use client";

import axios from "axios";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useClub, AnnouncementScope } from "@/hooks/use-clubs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { formatUserHandle } from "@/lib/formatters";
import { ArrowLeft, Check, Megaphone, Pin, Users, AlertTriangle } from "lucide-react";

export default function ClubDetailPage() {
  // Adres /dashboard/clubs/<id> ise clubId = <id>
  const params = useParams<{ clubId: string }>();
  const clubId = params.clubId;

  const { data: session } = useSession();
  const currentUserId = session?.user?.id;

  const { club, members, announcements, pending, isLeader, isLoading, error, apply, approve, createAnnouncement } =
    useClub(clubId, currentUserId);

  const approvedMembers = members.filter((m) => m.status === "APPROVED");
  const myMembership = members.find((m) => m.userId === currentUserId);

  const [actionError, setActionError] = useState<string | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [scope, setScope] = useState<AnnouncementScope>("CLUB_ONLY");
  const [isPinned, setIsPinned] = useState(false);
  const [isPosting, setIsPosting] = useState(false);

  const messageOf = (err: unknown, fallback: string) =>
    (axios.isAxiosError(err) ? err.response?.data?.message?.toString() : undefined) || fallback;

  const handleApply = async () => {
    setActionError(null);
    try {
      setIsApplying(true);
      await apply();
    } catch (err) {
      setActionError(messageOf(err, "Could not apply to this club."));
    } finally {
      setIsApplying(false);
    }
  };

  const handleApprove = async (memberId: string) => {
    setActionError(null);
    try {
      await approve(memberId);
    } catch (err) {
      setActionError(messageOf(err, "Could not approve the application."));
    }
  };

  const handleAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    if (title.trim().length < 3 || content.trim().length < 10) {
      setActionError("Title needs 3+ characters and content needs 10+ characters.");
      return;
    }
    try {
      setIsPosting(true);
      await createAnnouncement({ title: title.trim(), content: content.trim(), scope, isPinned });
      setTitle("");
      setContent("");
      setIsPinned(false);
    } catch (err) {
      setActionError(messageOf(err, "Could not post the announcement."));
    } finally {
      setIsPosting(false);
    }
  };

  if (isLoading && !club) {
    return (
      <div className="max-w-[1200px] mx-auto space-y-6">
        <Skeleton className="h-24 border-2 border-black" />
        <Skeleton className="h-64 border-2 border-black" />
      </div>
    );
  }

  if (error || !club) {
    return (
      <div className="max-w-[1200px] mx-auto space-y-4">
        <Link href="/dashboard/clubs" className="font-bold uppercase text-sm flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" /> Back to clubs
        </Link>
        <div className="border-4 border-black bg-red-400 p-4 rounded-base flex items-center gap-3 font-bold">
          <AlertTriangle className="h-5 w-5" />
          {error?.message || "Club not found."}
        </div>
      </div>
    );
  }

  const sortedAnnouncements = [...announcements].sort(
    (a, b) => Number(b.isPinned) - Number(a.isPinned) || b.createdAt.localeCompare(a.createdAt),
  );

  return (
    <div className="max-w-[1200px] mx-auto space-y-6 pb-24 font-base">
      <Link href="/dashboard/clubs" className="font-bold uppercase text-sm flex items-center gap-1">
        <ArrowLeft className="h-4 w-4" /> Back to clubs
      </Link>

      {/* Başlık ve Katıl butonu */}
      <div className="bg-white border-4 border-black rounded-base p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-black uppercase tracking-tighter">{club.name}</h1>
          <p className="text-gray-700">{club.description}</p>
          {club.manifesto && <p className="italic text-gray-600">{club.manifesto}</p>}
        </div>
        <div className="shrink-0">
          {isLeader ? (
            <span className="inline-block border-2 border-black bg-main px-3 py-1 font-black uppercase text-sm">Leader</span>
          ) : myMembership?.status === "APPROVED" ? (
            <span className="inline-block border-2 border-black bg-green-300 px-3 py-1 font-black uppercase text-sm">Member</span>
          ) : myMembership?.status === "PENDING" ? (
            <span className="inline-block border-2 border-black bg-yellow-200 px-3 py-1 font-black uppercase text-sm">Application pending</span>
          ) : (
            <Button onClick={handleApply} disabled={isApplying} className="border-2 border-black font-black uppercase">
              {isApplying ? "Applying..." : "Join club"}
            </Button>
          )}
        </div>
      </div>

      {actionError && (
        <div className="border-4 border-black bg-red-400 p-4 rounded-base font-bold">{actionError}</div>
      )}

      {/* Lider için bekleyen başvurular */}
      {isLeader && (
        <section className="bg-white border-4 border-black rounded-base p-6 space-y-3">
          <h2 className="font-black uppercase text-xl">Pending applications ({pending.length})</h2>
          {pending.length === 0 ? (
            <p className="text-gray-500 font-bold text-sm">No pending applications.</p>
          ) : (
            <ul className="space-y-2">
              {pending.map((m) => (
                <li key={m.id} className="flex items-center justify-between border-2 border-black rounded-base p-3">
                  <span className="font-bold">{formatUserHandle(m.userId)}</span>
                  <Button onClick={() => handleApprove(m.id)} className="border-2 border-black font-black uppercase">
                    <Check className="h-4 w-4 mr-1" /> Approve
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Duyurular */}
        <section className="lg:col-span-2 bg-white border-4 border-black rounded-base p-6 space-y-4">
          <h2 className="font-black uppercase text-xl flex items-center gap-2">
            <Megaphone className="h-5 w-5" /> Announcements
          </h2>

          {isLeader && (
            <form onSubmit={handleAnnouncement} className="border-2 border-black rounded-base p-4 space-y-3">
              <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} aria-label="Announcement title" />
              <textarea
                placeholder="Write your announcement..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={5000}
                rows={3}
                aria-label="Announcement content"
                className="w-full border-2 border-black rounded-base p-2"
              />
              <div className="flex flex-wrap items-center gap-4">
                <select
                  value={scope}
                  onChange={(e) => setScope(e.target.value as AnnouncementScope)}
                  aria-label="Announcement scope"
                  className="border-2 border-black rounded-base p-2 font-bold"
                >
                  <option value="CLUB_ONLY">Club only</option>
                  <option value="PUBLIC">Public</option>
                </select>
                <label className="flex items-center gap-2 font-bold text-sm">
                  <input type="checkbox" checked={isPinned} onChange={(e) => setIsPinned(e.target.checked)} /> Pin
                </label>
                <Button type="submit" disabled={isPosting} className="border-2 border-black font-black uppercase">
                  {isPosting ? "Posting..." : "Post"}
                </Button>
              </div>
            </form>
          )}

          {sortedAnnouncements.length === 0 ? (
            <p className="text-gray-500 font-bold text-sm">No announcements yet.</p>
          ) : (
            <ul className="space-y-3">
              {sortedAnnouncements.map((a) => (
                <li key={a.id} className="border-2 border-black rounded-base p-4">
                  <div className="flex items-center gap-2 mb-1">
                    {a.isPinned && <Pin className="h-4 w-4" aria-label="Pinned" />}
                    <h3 className="font-black uppercase">{a.title}</h3>
                  </div>
                  <p className="text-gray-700 whitespace-pre-line">{a.content}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {formatUserHandle(a.authorId)} · {new Date(a.createdAt).toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Üyeler */}
        <section className="bg-white border-4 border-black rounded-base p-6 space-y-3">
          <h2 className="font-black uppercase text-xl flex items-center gap-2">
            <Users className="h-5 w-5" /> Members ({approvedMembers.length})
          </h2>
          {approvedMembers.length === 0 ? (
            <p className="text-gray-500 font-bold text-sm">No members yet.</p>
          ) : (
            <ul className="space-y-2">
              {approvedMembers.map((m) => (
                <li key={m.id} className="border-2 border-black rounded-base px-3 py-2 font-bold">
                  {formatUserHandle(m.userId)}
                  {club.leaders.includes(m.userId) && <span className="ml-2 text-xs uppercase">· leader</span>}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
