"use client";

import type { ReactNode } from "react";
import { useIsNativeApp } from "@/lib/native-app";

/** Renders children on the website only, never inside the Android app (see lib/native-app.ts). */
export function WebOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return <>{useIsNativeApp() ? fallback : children}</>;
}
