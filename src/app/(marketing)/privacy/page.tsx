import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Daystrong",
};

// Keep in step with the Google Play Data safety answers (docs/PLAY_STORE_LISTING.md).

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="text-2xl font-semibold text-text-primary mt-8">{children}</h2>
);
const List = ({ children }: { children: ReactNode }) => <ul className="list-disc pl-6 space-y-2">{children}</ul>;
const B = ({ children }: { children: ReactNode }) => <strong className="text-text-primary">{children}</strong>;

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold tracking-tight mb-8">Privacy Policy</h1>
      <div className="prose prose-invert max-w-none text-text-secondary space-y-6">
        <p><strong>Last updated: 12 December 2026</strong></p>

        <p>
          This policy explains what Daystrong (&quot;we&quot;, the Daystrong website and Android app, run by Daystrong
          Technologies, India) collects, why, who helps us process it, and how you can delete it. We do not sell your
          data and we do not show ads.
        </p>

        <H2>1. What we collect</H2>
        <List>
          <li><B>Account:</B> your name, email address and sign-in details (or your Google account&apos;s name and email if you sign in with Google).</li>
          <li><B>Fitness profile:</B> age, sex, height, weight, target weight, goal, activity level and training experience, which we use to set your calorie and macro targets.</li>
          <li><B>What you log:</B> meals and custom foods, water, workouts, sets and training plans, weight and body measurements, sleep, mood and energy.</li>
          <li><B>Location (only when you record a run):</B> precise GPS location while a run, walk or ride is being recorded, with the app open or its &quot;recording&quot; notification showing. We save the route, distance, pace and start point with that activity. We never collect location in the background or when you are not recording.</li>
          <li><B>AI coach:</B> the messages you send to the AI coach and its replies, and text you type or speak to log food or workouts. Voice is turned into text by your phone; we never receive audio.</li>
          <li><B>Payments:</B> a record of PRO purchases (amount, date, order and payment IDs). Card, UPI and bank details are entered with Razorpay and never reach our servers.</li>
          <li><B>Notifications:</B> a push-notification token for your device and your reminder settings (which reminders, at what times, your time zone).</li>
          <li><B>Technical logs:</B> our hosting provider keeps short-lived server logs (such as IP address and request time) to keep the service running and secure.</li>
        </List>
        <p>We do not collect your contacts, photos, files, calendar, browsing history or advertising ID, and we use no analytics or advertising trackers.</p>

        <H2>2. How we use it</H2>
        <List>
          <li>To run the app: save your logs, calculate targets, show your progress, records and charts.</li>
          <li>To personalise coaching: the AI coach and daily insight read your profile and recent logs to answer you.</li>
          <li>To send the reminders you turn on (meals, water, goals). You can switch them off in Settings → Notifications or in your phone&apos;s settings.</li>
          <li>To process PRO payments and keep the records the law requires.</li>
          <li>To keep the service secure and fix problems.</li>
        </List>

        <H2>3. Who processes your data for us</H2>
        <p>These companies handle data only to provide their service to Daystrong, under their own security and privacy terms:</p>
        <List>
          <li><B>Clerk</B> — sign-in and account security.</li>
          <li><B>Supabase</B> — our database, hosted in Tokyo, Japan.</li>
          <li><B>Vercel</B> — hosts the website and app server.</li>
          <li><B>Google (Gemini API)</B> — generates AI coach replies, daily insights and food/workout parsing from the text and data we send with each request.</li>
          <li><B>Google (Firebase Cloud Messaging)</B> — delivers push notifications to your phone.</li>
          <li><B>Razorpay</B> — processes PRO payments.</li>
          <li><B>OpenFreeMap</B> — supplies the map images behind your routes; your device requests map tiles for the area shown, which reveals that area and your IP address to them.</li>
        </List>
        <p>
          Because these providers run servers outside India, your data may be stored and processed outside India. We may
          also disclose data if the law requires it.
        </p>

        <H2>4. How long we keep it</H2>
        <p>
          We keep your data while your account exists so your history and progress stay available. When you delete your
          account, everything is deleted from our database straight away. Razorpay keeps its own payment records as
          Indian law requires; provider logs and backups expire on their own schedules.
        </p>

        <H2>5. Deleting your data</H2>
        <p>
          You can delete your account and all your data at any time from Settings → Delete account, in the app or on the
          website. You can also ask us to do it: see <Link href="/delete-account" className="text-brand-500 hover:underline">daystrong.vercel.app/delete-account</Link>.
          You can delete individual entries (meals, workouts, runs, weights) from inside the app whenever you like.
        </p>

        <H2>6. Your rights</H2>
        <p>
          Under India&apos;s Digital Personal Data Protection Act, 2023 you can ask us to access, correct or erase your
          personal data, withdraw consent, and nominate someone to act for you. Most of this you can do yourself in the
          app; for anything else, email us. You can also complain to the Data Protection Board of India.
        </p>

        <H2>7. Security</H2>
        <p>
          All traffic is encrypted with HTTPS. Access to the database is restricted to our server, and every request is
          checked so you can only see your own data.
        </p>

        <H2>8. Children</H2>
        <p>Daystrong is meant for people aged 18 and over. We do not knowingly collect data from anyone younger; if you think a child has an account, email us and we will delete it.</p>

        <H2>9. Not medical advice</H2>
        <p>Daystrong and its AI coach give general fitness and nutrition information, not medical advice. Talk to a doctor before starting a new diet or training programme.</p>

        <H2>10. Changes</H2>
        <p>If we change this policy we will update the date above, and tell you in the app if the change is significant.</p>

        <H2>11. Contact us</H2>
        <p>
          Email <a href={`mailto:${SUPPORT_EMAIL}`} className="text-brand-500 hover:underline">{SUPPORT_EMAIL}</a> or use our{" "}
          <Link href="/contact" className="text-brand-500 hover:underline">Contact page</Link>. Daystrong Technologies,
          5-26/A, Gas Center, Bhadrachalam, Telangana 507111, India.
        </p>
      </div>
    </div>
  );
}
