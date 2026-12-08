"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

/**
 * N'affiche rien sur /commander et /commander/merci. Sert à ne charger aucun
 * outil de mesure sur ces pages : leur adresse porte le jeton ?ref du prospect,
 * qui ne doit pas partir chez Plausible, Google ou Vercel.
 */
const HideOnOrderPages = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname()
  if (pathname?.startsWith("/commander")) return null
  return <>{children}</>
}

export default HideOnOrderPages
