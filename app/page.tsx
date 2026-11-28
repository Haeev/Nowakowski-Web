import dynamic from "next/dynamic"
import Nav from "@/components/layout/Nav"
import Footer from "@/components/layout/Footer"
import Hero from "@/components/sections/Hero"
import Processus from "@/components/sections/Processus"
import JsonLd from "@/components/sections/JsonLd"
import FloatingContactButton from "@/components/ui/FloatingContactButton"
import BlogTeaser from "@/components/sections/BlogTeaser"
import LocalZones from "@/components/sections/LocalZones"

export const revalidate = 3600

const Tarifs = dynamic(() => import("@/components/sections/Tarifs"))
const Services = dynamic(() => import("@/components/sections/Services"))
const Realisations = dynamic(() => import("@/components/sections/Realisations"))
const PourquoiMoi = dynamic(() => import("@/components/sections/PourquoiMoi"))
const Faq = dynamic(() => import("@/components/sections/Faq"))
const Contact = dynamic(() => import("@/components/sections/Contact"))

const HomePage = async () => (
  <>
    <JsonLd />
    <Nav />
    <main id="main-content">
      <Hero />
      <Processus />
      <Tarifs />
      <Services />
      <Realisations />
      <PourquoiMoi />
      <LocalZones />
      <BlogTeaser />
      <Faq />
      <Contact />
    </main>
    <Footer />
    <FloatingContactButton />
  </>
)

export default HomePage
