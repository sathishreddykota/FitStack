import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Delete your account",
  description: "How to delete your Daystrong account and data",
};

// Public page (no sign-in needed): Google Play links here as the
// "request data deletion" URL. Also where the app lands after deleting.
export default async function DeleteAccountPage({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  const { deleted } = await searchParams;

  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold tracking-tight mb-8">Delete your Daystrong account</h1>

      {deleted === "1" && (
        <div className="mb-8 rounded-2xl border border-brand-500/40 bg-surface-1 p-6">
          <p className="text-lg font-semibold text-text-primary">Your account has been deleted.</p>
          <p className="mt-1 text-sm text-text-secondary">All your Daystrong data has been removed. Thanks for training with us.</p>
        </div>
      )}

      <div className="prose prose-invert max-w-none text-text-secondary space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Delete it yourself (instant)</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Open the Daystrong app, or <Link href="/sign-in?redirect_url=/settings" className="text-brand-500 hover:underline">sign in on the website</Link>.</li>
          <li>Go to <strong className="text-text-primary">Settings</strong>.</li>
          <li>Scroll to <strong className="text-text-primary">Delete account</strong>, type DELETE and confirm.</li>
        </ol>

        <h2 className="text-2xl font-semibold text-text-primary">Or ask us to delete it</h2>
        <p>
          Email <a href={`mailto:${SUPPORT_EMAIL}?subject=Delete%20my%20Daystrong%20account`} className="text-brand-500 hover:underline">{SUPPORT_EMAIL}</a>{" "}
          from the email address you signed up with, with the subject &quot;Delete my Daystrong account&quot;. We delete it within 7 days and reply to confirm.
        </p>

        <h2 className="text-2xl font-semibold text-text-primary">What is deleted</h2>
        <p>
          Everything: your sign-in, name and email, fitness profile, meals and custom foods, workouts and training plans,
          GPS runs and routes, weight, sleep and recovery logs, AI coach conversations, notification settings and device
          tokens, and your payment records in Daystrong. It is removed straight away and cannot be recovered.
        </p>

        <h2 className="text-2xl font-semibold text-text-primary">What is kept</h2>
        <p>
          Nothing in Daystrong. Our payment provider, Razorpay, keeps its own record of any payment you made, as Indian
          law requires. Any PRO time you have left ends when you delete your account.
        </p>
      </div>
    </div>
  );
}
