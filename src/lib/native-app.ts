"use client";

import { useSyncExternalStore } from "react";
import { Capacitor } from "@capacitor/core";

// ─────────────────────────────────────────────
// "Is this page running inside the Daystrong Android app?"
//
// Google Play only allows digital purchases in a Play app through Play Billing
// (or an enrolled alternative-billing programme). Until Daystrong has one of
// those, the app must not offer, price or link to the Razorpay PRO checkout,
// so purchase UI is hidden whenever this is true. The website is unchanged.
// ─────────────────────────────────────────────

const noop = () => () => {};

/** True inside the native app. Always false during server render and hydration's first pass. */
export function useIsNativeApp(): boolean {
  return useSyncExternalStore(
    noop,
    () => Capacitor.isNativePlatform(),
    () => false,
  );
}

/** Non-hook check for event handlers. */
export const isNativeApp = () => typeof window !== "undefined" && Capacitor.isNativePlatform();
