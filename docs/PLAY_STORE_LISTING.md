# Daystrong — Google Play listing draft

Draft for Play Console. Copy each block into the matching field. Limits are Google's.

---

## ⚠️ Fix before you submit (Google will reject or suspend otherwise)

1. ✅ **Account deletion** — built: Settings → Delete account (in the app and on the web), and the public page **https://daystrong.vercel.app/delete-account**. Put that link in *Data safety → Data deletion* and in the *Delete account URL* field.
2. **Paying for PRO inside the app.** Google's rules say digital features bought inside a Play app must use **Google Play Billing**. In India you can instead enrol in Google's **alternative billing / user choice billing** program and keep Razorpay, but you must enrol *before* release. ✅ Done for now: inside the Android app the price, "Get PRO" buttons and Razorpay checkout are hidden (`src/lib/native-app.ts`); the website is unchanged. Trial users still get PRO in the app. Decide later between Play Billing and alternative billing.
3. **Privacy policy is too thin** (a "Deleting your data" section is now added). https://daystrong.vercel.app/privacy doesn't mention location (GPS runs), push notifications, the AI coach (Google Gemini), how long data is kept, or how to delete it. Google checks that the policy matches the Data safety form.
4. **Foreground location service.** The app declares `FOREGROUND_SERVICE_LOCATION`, so Play Console will ask for a *foreground service declaration*. You'll need a short screen recording (YouTube link, can be unlisted) of starting a GPS run with the notification visible.
5. **New personal developer account:** Google requires a **closed test with at least 12 testers for 14 days in a row** before you can publish to production.

---

## Store listing

**App name** (30 max)
```
Daystrong: Fitness & Diet
```
(If you'd rather keep it plain: `Daystrong`)

**Short description** (80 max)
```
Track Indian meals, workouts, runs & recovery — with an AI coach that knows you.
```

**Full description** (4000 max)
```
Daystrong is the all-in-one fitness app for people who lift, run and eat Indian food.

Stop switching between a calorie counter, a workout log, a running app and a sleep tracker. Daystrong keeps your nutrition, training, runs and recovery in one place — and its AI coach reads all of it to tell you what to do next.

EAT RIGHT, THE INDIAN WAY
• 200+ Indian foods built in — dal, roti, idli, biryani, paneer and more
• Real serving sizes: 1 roti, 1 cup rice, 1 scoop whey — not just grams
• Quick add, saved meals and water tracking
• Calorie, protein, carb and fibre targets set for your goal

TRAIN WITH A PLAN
• Personal training plans and a weekly calendar
• Log sets, reps and weights in seconds — or just say it out loud
• Strength progress, personal records and training volume charts

RUN WITH GPS
• Record runs with distance, pace and a route map
• Personal bests for 1 km, 5 km, 10 km, half marathon and more

RECOVER AND KEEP GOING
• Log sleep, mood and energy
• Weight trend toward your target
• Daily reminders at the times you choose

AN AI COACH THAT KNOWS YOUR DATA
• Ask anything — "What should I eat after leg day?" — and get an answer based on what you actually logged
• A daily insight on your nutrition, training and recovery

FREE AND PRO
Free forever: food logging with Indian foods, quick add and saved meals, water and weight tracking, manual workout logging.
PRO: AI coach, voice logging, personal training plans, progress and strength analytics, sleep and recovery tracking, GPS runs and the daily AI insight. Every new account gets 7 days of PRO free.

Daystrong is not a medical app. Talk to a doctor before starting a new diet or training programme.

Questions? Write to us from the Contact page at daystrong.vercel.app/contact.
```
> ⚠️ Because PRO can't be bought in the Android app yet, drop the "FREE AND PRO" paragraph's price wording or the whole paragraph until in-app buying exists — Google rejects listings that advertise purchases the app sends elsewhere.

**Category:** Health & Fitness
**Tags (pick up to 5):** Fitness tracker, Calorie counter, Workout tracker, Running, Diet & nutrition
**Contact email:** your own email (Play shows it publicly)
**Website:** https://daystrong.vercel.app
**Privacy policy:** https://daystrong.vercel.app/privacy (after fix #3)

**Graphics you need**
- App icon 512×512 PNG (the Ring logo on Ember)
- Feature graphic 1024×500 (e.g. "Build the body. Build the strength." over the dark background)
- 2–8 phone screenshots — suggested: Dashboard, Food log with Indian foods, Workout log, GPS run map, AI Coach chat, Progress charts

---

## App content answers

| Question | Answer |
|---|---|
| Ads | **No**, the app has no ads |
| App access | **Some features need sign-in.** Give Google a test account (email + password you create just for review), and say "Sign in with email on the first screen." |
| Content rating (IARC) | Category *Utility/Productivity/Other*; answer **No** to violence, sex, drugs, gambling, user-to-user chat. AI coach: answer Yes to "generates content with AI" if asked. Expected rating: **Everyone / 3+** |
| Target audience | **18 and over** (simplest: avoids Families policy rules) |
| News app | No |
| Health apps declaration | Tick **Fitness / Activity tracking** and **Nutrition / Diet / Weight management**. Not a medical device. |
| Government app | No |
| Financial features | None |

---

## Data safety form

**Does your app collect or share any of the required user data types?** Yes
**Is all user data encrypted in transit?** Yes (HTTPS only)
**Do you provide a way for users to request that their data is deleted?** Yes — https://daystrong.vercel.app/delete-account

"Shared" = sent to another company for *their* use. Clerk, Supabase, Vercel, Google Gemini, Firebase and Razorpay process data **on your behalf** (service providers), which Google says does **not** count as sharing. So the answer for **Shared** is **No** for every row below.

| Data type | Collected | Required or optional | Purposes |
|---|---|---|---|
| **Location → Precise location** | Yes | Optional (only when recording a run) | App functionality |
| **Location → Approximate location** | Yes | Optional (only when recording a run) | App functionality |
| **Personal info → Name** | Yes | Required | App functionality, Account management |
| **Personal info → Email address** | Yes | Required | App functionality, Account management |
| **Personal info → User IDs** | Yes | Required | App functionality, Account management |
| **Health and fitness → Health info** (weight, height, sleep, mood) | Yes | Optional | App functionality, Personalisation |
| **Health and fitness → Fitness info** (workouts, runs, meals) | Yes | Optional | App functionality, Personalisation |
| **Messages → Other in-app messages** (AI coach chats) | Yes | Optional | App functionality |
| **Financial info → Purchase history** (PRO payments) | Yes | Optional | App functionality |
| **App info and performance → Crash logs / Diagnostics** | No | | |
| **Device or other IDs** (push notification token) | Yes | Optional | App functionality |

Not collected: contacts, photos/videos, audio (voice logging is turned into text on the phone), files, calendar, web browsing, app interactions/analytics (no analytics SDK).

Location detail for the form: *"Collected only while the user is recording a run, with the app open or the run notification showing. Never collected in the background or when the app is closed."*

Card details: Razorpay's checkout takes the card, not Daystrong's servers. Not needed while the app hides the checkout. If you later keep Razorpay via alternative billing, also tick **Financial info → Payment info: collected, not shared, Optional, App functionality**, since the checkout runs inside your app.

---

## Release

1. Testing → **Closed testing** → create track → upload `C:\Users\sathi\daystrong-release\daystrong-1.0-release.aab`
2. Add 12+ testers (Google Group or email list), share the opt-in link, keep it running 14 days
3. Release notes (500 max):
   ```
   First release of Daystrong — Indian food logging, workouts, GPS runs, recovery tracking and an AI coach in one app.
   ```
4. After 14 days: apply for production access → promote the release
