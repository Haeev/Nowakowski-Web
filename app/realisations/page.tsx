import type { Metadata } from "next"

import Footer from "@/components/layout/Footer"
import Nav from "@/components/layout/Nav"
import Realisations from "@/components/sections/Realisations"
import FloatingContactButton from "@/components/ui/FloatingContactButton"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Réalisations et preuves",
  description:
    "Une étude de cas réelle (Wardogs France), un outil de mesure pour comparer vous-même, et des sites de démonstration par métier.",
  alternates: { canonical: `${siteConfig.productionUrl}/realisations` },
}

const RealisationsPage = () => (
  <>
    <Nav />
    <main id="main-content">
      <h1 className="sr-only">Réalisations et preuves</h1>
      <Realisations />
    </main>
    <Footer />
    <FloatingContactButton />
  </>
)

export default RealisationsPage
