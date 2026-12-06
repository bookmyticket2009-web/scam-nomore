
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";

type ReportActionsProps = {
  scanId: string | null;
};

export default function ReportActions({
  scanId,
}: ReportActionsProps) {
  const [saved, setSaved] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(true);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  const id = scanId;

  const checkSavedStatus = useCallback(async () => {
    if (!id) {
      setChecking(false);
      return;
    }

    try {
      const res = await fetch(
        `/api/reports?scan_id=${encodeURIComponent(id)}`,
        { cache: "no-store" }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Could not check saved status.");
      }

      setSaved(Boolean(data.saved));
    } catch (error) {
      console.error("Saved status check failed:", error);
    } finally {
      setChecking(false);
    }
  }, [id]);

  useEffect(() => {
    checkSavedStatus();
  }, [checkSavedStatus]);

  if (!id) return null;

  async function toggle() {
    if (busy || checking) return;

    const previousSaved = saved;
    const nextSaved = !previousSaved;

    setBusy(true);
    setMessage("");

    // Optimistic update: update the button immediately.
    setSaved(nextSaved);

    try {
      const res = await fetch(
        previousSaved
          ? `/api/reports?scan_id=${encodeURIComponent(id)}`
          : "/api/reports",
        {
          method: previousSaved ? "DELETE" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          ...(previousSaved
            ? {}
            : {
                body: JSON.stringify({ scan_id: id }),
              }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Could not update saved reports.");
      }

      setSaved(Boolean(data.saved));

      // Notify the Saved Reports page to refresh its list.
      window.dispatchEvent(
        new CustomEvent("saved-reports-updated", {
          detail: {
            scanId: id,
            saved: Boolean(data.saved),
            report: data.report ?? null,
          },
        })
      );

      setMessage(
        data.saved
          ? "Report saved successfully."
          : "Report removed from saved reports."
      );
    } catch (error) {
      // Roll back if the server rejects the operation.
      setSaved(previousSaved);

      setMessage(
        error instanceof Error ? error.message : "Request failed."
      );
    } finally {
      setBusy(false);
    }
  }

  async function sendFeedback(
    value: "correct" | "incorrect"
  ) {
    if (busy) return;

    setBusy(true);
    setMessage("");

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          scan_id: id,
          rating: value,
          comment,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || "Could not submit feedback."
        );
      }

      setFeedback(value);
      setMessage("Thanks. Your feedback was saved.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Request failed."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-5 rounded-xl border border-line bg-white/[.025] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">
            Keep this report?
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Save it to your account for later.
          </p>
        </div>

        <button
          type="button"
          disabled={busy || checking}
          onClick={toggle}
          className="btn-ghost flex items-center gap-2 text-xs disabled:opacity-50"
        >
          {saved ? (
            <BookmarkCheck size={15} />
          ) : (
            <Bookmark size={15} />
          )}

          {checking
            ? "Checking..."
            : saved
              ? "Saved"
              : "Save report"}
        </button>
      </div>

      <div className="mt-4 border-t border-line pt-4">
        <p className="text-sm font-semibold">
          Was this assessment helpful?
        </p>

        <div className="mt-2 flex gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => sendFeedback("correct")}
            className={`btn-ghost flex items-center gap-2 text-xs ${
              feedback === "correct"
                ? "border-mint text-mint"
                : ""
            }`}
          >
            <ThumbsUp size={14} />
            Looks correct
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => sendFeedback("incorrect")}
            className={`btn-ghost flex items-center gap-2 text-xs ${
              feedback === "incorrect"
                ? "border-rose-400 text-rose-300"
                : ""
            }`}
          >
            <ThumbsDown size={14} />
            Incorrect result
          </button>
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          maxLength={1000}
          placeholder="Optional: tell us what the AI got wrong (up to 1,000 characters)"
          className="field mt-3 min-h-20 text-sm"
        />
      </div>

      {message && (
        <p className="mt-3 text-xs text-slate-400" role="status">
          {message}
        </p>
      )}
    </div>
  );
}
