"use client";

import { useState } from "react";
import { formatDistanceToNow, format } from "date-fns";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  ActiveBan,
  BAN_ACTIONS,
  BanAction,
  REPORT_STATUSES,
  Report,
  ReportStatus,
  errorMessage,
  humanize,
  useModeration,
  useModerationRole,
} from "@/hooks/use-moderation";

const tabClass =
  "bg-white border-4 border-black px-6 py-2.5 font-black uppercase text-xs rounded-base data-[state=active]:bg-main shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] data-[state=active]:translate-x-0.5 data-[state=active]:translate-y-0.5 data-[state=active]:shadow-none transition-all";
const fieldClass = "border-2 border-border rounded-base p-2 text-sm font-medium bg-white";
const cardClass =
  "bg-white border-4 border-border rounded-base p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]";

/** Kısa bir form gönderir; hatayı formun içinde gösterir. */
function useSubmit() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
      return true;
    } catch (err) {
      setError(errorMessage(err));
      return false;
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, run };
}

function ResolveForm({ onResolve }: { onResolve: (notes: string) => Promise<void> }) {
  const [notes, setNotes] = useState("");
  const { busy, error, run } = useSubmit();
  return (
    <div className="flex flex-col gap-2">
      <textarea
        aria-label="Resolution notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="What did you decide? (at least 10 characters)"
        className={`${fieldClass} min-h-[60px]`}
      />
      {error && <p className="text-sm font-bold text-red-600">{error}</p>}
      <Button
        size="sm"
        disabled={notes.trim().length < 10 || busy}
        onClick={() => run(() => onResolve(notes.trim()))}
        className="self-start font-bold"
      >
        {busy ? "Saving..." : "Mark as resolved"}
      </Button>
    </div>
  );
}

function BanForm({
  onBan,
}: {
  onBan: (action: BanAction, reason: string, banUntil?: string) => Promise<void>;
}) {
  const [action, setAction] = useState<BanAction>("BAN_USER_TEMPORARY");
  const [reason, setReason] = useState("");
  const [until, setUntil] = useState("");
  const { busy, error, run } = useSubmit();
  const needsDate = action !== "BAN_USER_PERMANENT";
  const valid = reason.trim().length >= 3 && (!needsDate || until !== "");

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <select
          aria-label="Ban type"
          value={action}
          onChange={(e) => setAction(e.target.value as BanAction)}
          className={fieldClass}
        >
          {BAN_ACTIONS.map((a) => (
            <option key={a} value={a}>
              {humanize(a)}
            </option>
          ))}
        </select>
        {needsDate && (
          <input
            type="date"
            aria-label="Ban until"
            value={until}
            min={new Date(Date.now() + 86_400_000).toISOString().slice(0, 10)}
            onChange={(e) => setUntil(e.target.value)}
            className={fieldClass}
          />
        )}
      </div>
      <input
        aria-label="Ban reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Reason (visible to moderators)"
        className={fieldClass}
      />
      {error && <p className="text-sm font-bold text-red-600">{error}</p>}
      <Button
        size="sm"
        disabled={!valid || busy}
        onClick={() =>
          run(() =>
            onBan(
              action,
              reason.trim(),
              needsDate ? new Date(`${until}T00:00:00`).toISOString() : undefined,
            ),
          )
        }
        className="self-start font-bold bg-red-500 text-white"
      >
        {busy ? "Banning..." : "Ban user"}
      </Button>
    </div>
  );
}

function ReportCard({
  report,
  names,
  canBan,
  onResolve,
  onBan,
}: {
  report: Report;
  names: Record<string, string>;
  canBan: boolean;
  onResolve: (notes: string) => Promise<void>;
  onBan: (action: BanAction, reason: string, banUntil?: string) => Promise<void>;
}) {
  const [panel, setPanel] = useState<"none" | "resolve" | "ban">("none");
  const isOpen = report.status === "OPEN" || report.status === "UNDER_REVIEW";
  const target = report.targetUserId ? names[report.targetUserId] ?? "…" : "—";

  return (
    <div className={cardClass}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span className="font-black">{humanize(report.reason)}</span>
        <span className="text-xs font-black uppercase px-2 py-1 border-2 border-border rounded-base bg-gray-50">
          {humanize(report.status)}
        </span>
      </div>
      <p className="text-sm mb-3 whitespace-pre-wrap">{report.description}</p>
      <p className="text-xs font-bold text-gray-500 mb-3">
        Reported user: <span className="text-black">{target}</span> · by{" "}
        {names[report.reporterId] ?? "…"} ·{" "}
        {formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })}
      </p>

      {report.resolutionNotes && (
        <p className="text-sm bg-gray-50 border-2 border-dashed border-border rounded-base p-2 mb-3">
          <span className="font-bold">Resolution:</span> {report.resolutionNotes}
        </p>
      )}

      {isOpen && (
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={panel === "resolve" ? "default" : "neutral"}
              onClick={() => setPanel(panel === "resolve" ? "none" : "resolve")}
              className="font-bold"
            >
              Resolve
            </Button>
            {canBan && report.targetUserId && (
              <Button
                size="sm"
                variant={panel === "ban" ? "default" : "neutral"}
                onClick={() => setPanel(panel === "ban" ? "none" : "ban")}
                className="font-bold"
              >
                Ban user
              </Button>
            )}
          </div>
          {panel === "resolve" && <ResolveForm onResolve={onResolve} />}
          {panel === "ban" && <BanForm onBan={onBan} />}
        </div>
      )}
    </div>
  );
}

function BanRow({
  ban,
  names,
  canBan,
  onUnban,
}: {
  ban: ActiveBan;
  names: Record<string, string>;
  canBan: boolean;
  onUnban: (reason: string) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const { busy, error, run } = useSubmit();

  return (
    <div className={cardClass}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-black">{names[ban.userId] ?? "…"}</p>
          <p className="text-xs font-bold text-gray-500">
            {humanize(ban.action)} ·{" "}
            {ban.banUntil ? `until ${format(new Date(ban.banUntil), "d MMM yyyy")}` : "permanent"}
          </p>
        </div>
        {canBan && (
          <Button size="sm" variant="neutral" onClick={() => setOpen(!open)} className="font-bold">
            Lift ban
          </Button>
        )}
      </div>
      <p className="text-sm mt-2">{ban.reason}</p>
      {open && (
        <div className="flex flex-col gap-2 mt-3">
          <input
            aria-label="Reason for lifting the ban"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Why are you lifting this ban?"
            className={fieldClass}
          />
          {error && <p className="text-sm font-bold text-red-600">{error}</p>}
          <Button
            size="sm"
            disabled={reason.trim().length < 3 || busy}
            onClick={() => run(() => onUnban(reason.trim()))}
            className="self-start font-bold"
          >
            {busy ? "Lifting..." : "Confirm"}
          </Button>
        </div>
      )}
    </div>
  );
}

export default function ModerationPage() {
  const role = useModerationRole();
  const [status, setStatus] = useState<ReportStatus | "ALL">("OPEN");
  const mod = useModeration(status, role.canModerate);

  if (role.isLoading) {
    return <p className="text-center py-8 text-muted-foreground">Loading...</p>;
  }

  // Sayfayı gizlemek kolaylık içindir; asıl koruma backend'deki RolesGuard (403)
  if (!role.canModerate) {
    return (
      <div className="max-w-xl mx-auto text-center py-16 flex flex-col items-center gap-3">
        <ShieldAlert className="w-10 h-10" />
        <h2 className="text-2xl font-bold">Moderators only</h2>
        <p className="text-muted-foreground">You do not have access to the moderation panel.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-20">
      <div>
        <h1 className="text-3xl font-black font-heading">Moderation</h1>
        <p className="text-muted-foreground font-medium">
          Review reports and manage bans.
          {!role.canBan && " Only super admins can ban or lift bans."}
        </p>
      </div>

      {mod.error && (
        <p className="font-bold text-red-600 border-2 border-red-600 rounded-base p-3 bg-red-50">
          {mod.error}
        </p>
      )}

      <Tabs defaultValue="reports" className="w-full">
        <TabsList className="bg-transparent !h-auto p-0 flex gap-4 flex-wrap border-none mb-6">
          <TabsTrigger value="reports" className={tabClass}>
            Reports
          </TabsTrigger>
          <TabsTrigger value="bans" className={tabClass}>
            Active bans ({mod.bans.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="reports" className="flex flex-col gap-4">
          <select
            aria-label="Filter reports by status"
            value={status}
            onChange={(e) => setStatus(e.target.value as ReportStatus | "ALL")}
            className={`${fieldClass} self-start font-bold`}
          >
            <option value="ALL">All reports</option>
            {REPORT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {humanize(s)}
              </option>
            ))}
          </select>

          {mod.isLoading ? (
            <p className="text-muted-foreground">Loading reports...</p>
          ) : mod.reports.length === 0 ? (
            <p className="text-muted-foreground">No reports here.</p>
          ) : (
            mod.reports.map((report) => (
              <ReportCard
                key={report.id}
                report={report}
                names={mod.names}
                canBan={role.canBan}
                onResolve={(notes) => mod.resolveReport(report.id, notes)}
                onBan={(action, reason, until) =>
                  mod.banUser(report.targetUserId!, action, reason, until)
                }
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="bans" className="flex flex-col gap-4">
          {mod.isLoading ? (
            <p className="text-muted-foreground">Loading bans...</p>
          ) : mod.bans.length === 0 ? (
            <p className="text-muted-foreground">No active bans.</p>
          ) : (
            mod.bans.map((ban) => (
              <BanRow
                key={ban.id}
                ban={ban}
                names={mod.names}
                canBan={role.canBan}
                onUnban={(reason) => mod.unbanUser(ban.userId, reason)}
              />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
