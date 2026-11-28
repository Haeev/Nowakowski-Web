"use client"

import dynamic from "next/dynamic"

// Next 15 n'accepte `ssr: false` que depuis un composant client.
export const AuditWidget = dynamic(
  () => import("@/components/audit/AuditWidget"),
  { ssr: false },
)

export const CookieBanner = dynamic(
  () => import("@/components/consent/CookieBanner"),
  { ssr: false },
)
