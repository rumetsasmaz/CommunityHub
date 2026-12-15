"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  REPORT_REASONS,
  ReportReason,
  createReport,
  errorMessage,
  humanize,
} from "@/hooks/use-moderation";

const MIN_DESCRIPTION = 10; // backend CreateReportDto ile aynı kural

interface ReportPostOverlayProps {
  postId: string;
  authorId: string;
  onClose: () => void;
}

/** Gönderi kartının içinde açılan "Raporla" formu; kart formla birlikte uzar. */
export function ReportPostOverlay({ postId, authorId, onClose }: ReportPostOverlayProps) {
  const [reason, setReason] = useState<ReportReason>("SPAM");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const tooShort = description.trim().length < MIN_DESCRIPTION;

  const submit = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      await createReport({
        targetUserId: authorId,
        targetContentId: postId,
        reason,
        description: description.trim(),
      });
      setSent(true);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mb-4 bg-yellow-50 border-2 border-border rounded-base flex flex-col items-center p-4 animate-in fade-in duration-200">
      {sent ? (
        <>
          <p className="font-heading font-black text-xl mb-2">Thanks for reporting</p>
          <p className="font-bold text-gray-700 mb-4 text-center text-sm max-w-sm">
            Moderators will review this post.
          </p>
          <Button variant="neutral" onClick={onClose} className="font-bold">
            Close
          </Button>
        </>
      ) : (
        <div className="w-full max-w-sm flex flex-col gap-3">
          <p className="font-heading font-black text-xl text-center">Report post</p>

          <label className="text-sm font-bold" htmlFor={`report-reason-${postId}`}>
            Reason
          </label>
          <select
            id={`report-reason-${postId}`}
            value={reason}
            onChange={(e) => setReason(e.target.value as ReportReason)}
            className="border-2 border-border rounded-base p-2 font-bold bg-white"
          >
            {REPORT_REASONS.map((r) => (
              <option key={r} value={r}>
                {humanize(r)}
              </option>
            ))}
          </select>

          <label className="text-sm font-bold" htmlFor={`report-desc-${postId}`}>
            What is wrong with this post?
          </label>
          <textarea
            id={`report-desc-${postId}`}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={`At least ${MIN_DESCRIPTION} characters`}
            className="min-h-[70px] p-2 text-sm border-2 border-border rounded-base bg-white font-medium"
          />

          {error && <p className="text-sm font-bold text-red-600">{error}</p>}

          <div className="flex gap-3 justify-end">
            <Button variant="neutral" onClick={onClose} className="font-bold">
              Cancel
            </Button>
            <Button onClick={submit} disabled={tooShort || isSubmitting} className="font-bold">
              {isSubmitting ? "Sending..." : "Send report"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
