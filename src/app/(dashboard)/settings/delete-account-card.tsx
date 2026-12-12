"use client";

import { useState } from "react";
import { useClerk } from "@clerk/nextjs";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";
import { api, ApiError } from "@/lib/api-client";

/** Settings → Delete account. Asks the user to type DELETE before anything happens. */
export function DeleteAccountCard() {
  const { signOut } = useClerk();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function remove() {
    setBusy(true);
    setError(null);
    try {
      await api("/api/user", { method: "DELETE", body: { confirm: "DELETE" } });
      await signOut({ redirectUrl: "/delete-account?deleted=1" });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not delete your account. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[var(--color-error-500)]/30 bg-[var(--color-surface-1)] p-6 shadow-sm">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div>
          <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Delete account</h2>
          <p className="text-sm text-[var(--color-text-muted)]">
            Permanently delete your Daystrong account and everything you have logged.
          </p>
        </div>
        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex shrink-0 items-center gap-2 rounded-xl border border-[var(--color-error-500)]/40 px-6 py-2.5 font-bold text-[var(--color-error-500)] transition-colors hover:bg-[var(--color-error-500)] hover:text-white"
          >
            <Trash2 className="h-4 w-4" />
            Delete account
          </button>
        )}
      </div>

      {open && (
        <div className="mt-5 space-y-4 rounded-xl bg-[var(--color-error-500)]/10 p-4">
          <div className="flex gap-3 text-sm text-[var(--color-text-secondary)]">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-error-500)]" />
            <p>
              This deletes your profile, meals, workouts, runs, weight, sleep, AI coach chats, notification settings
              and sign-in. Any PRO time you have left is lost. <strong>This cannot be undone.</strong>
            </p>
          </div>
          <label className="block text-sm text-[var(--color-text-secondary)]">
            Type <strong className="text-[var(--color-text-primary)]">DELETE</strong> to confirm
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              autoCapitalize="characters"
              className="mt-2 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-4 py-2.5 text-[var(--color-text-primary)]"
            />
          </label>
          {error && <p className="text-sm font-medium text-[var(--color-error-500)]">{error}</p>}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={typed.trim() !== "DELETE" || busy}
              onClick={remove}
              className="flex items-center gap-2 rounded-xl bg-[var(--color-error-500)] px-6 py-2.5 font-bold text-white disabled:opacity-40"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
              Delete my account forever
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setOpen(false);
                setTyped("");
                setError(null);
              }}
              className="rounded-xl px-6 py-2.5 font-bold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
