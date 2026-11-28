import { Check } from "lucide-react"
import { OFFER_LABELS } from "@/lib/content/offer"
import { TRUST_BADGES } from "@/lib/content/trust-badges"
import { siteConfig } from "@/lib/site-config"
import { Button, Container, WhatsAppButton } from "../ui"
import MockupPreview from "./MockupPreview"

const Hero = () => (
  <section
    id="top"
    className="relative overflow-hidden pt-10 pb-14 md:pt-16 md:pb-20"
  >
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(171, 25, 245, 0.12) 0%, transparent 70%)",
      }}
    />

    <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          <span aria-hidden className="inline-block h-px w-8 bg-brand" />
          {siteConfig.name} · {siteConfig.address.locality},{" "}
          {siteConfig.address.region}
        </p>

        <h1 className="font-display text-[2rem] font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Sites web pour artisans en Moselle,{" "}
          <span className="text-gradient">prêts avant d&apos;être vendus.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
          Je fabrique la maquette de votre site avant de vous en parler. Vous
          la regardez. Si elle vous plaît, vous commandez en ligne.
        </p>

        <p className="mt-6 font-display text-2xl font-bold tracking-tight md:text-3xl">
          {OFFER_LABELS.priceLine}.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button href="#tarifs">Voir l&apos;offre</Button>
          <WhatsAppButton variant="outline" size="lg" />
        </div>

        <ul className="mt-8 flex flex-col gap-2 text-sm text-fg-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
          {TRUST_BADGES.map((badge) => (
            <li key={badge} className="flex items-center gap-2">
              <Check className="h-4 w-4 flex-shrink-0 text-brand" aria-hidden />
              {badge}
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-5">
        <MockupPreview />
      </div>
    </Container>
  </section>
)

export default Hero
