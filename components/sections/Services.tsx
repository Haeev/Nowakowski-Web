import { AnimatedSection, AnimatedItem, fadeUp, staggerContainer } from "../ui/animations"
import SectionLabel from "../ui/SectionLabel"
import { OFFER_EXCLUSIONS, OFFER_INCLUSIONS } from "@/lib/content/offer"
import { Container, IconBubble, Section, SectionHeading } from "../ui"

const Services = () => (
  <Section id="services">
    <Container>
      <AnimatedSection className="max-w-3xl">
        <AnimatedItem>
          <SectionLabel>Ce qui est compris</SectionLabel>
        </AnimatedItem>
        <AnimatedItem variants={fadeUp}>
          <SectionHeading>Tout est dans le prix. Voici la liste.</SectionHeading>
        </AnimatedItem>
      </AnimatedSection>

      <AnimatedSection
        as="ul"
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        variants={staggerContainer}
      >
        {OFFER_INCLUSIONS.map((inclusion) => (
          <AnimatedItem
            key={inclusion.title}
            as="li"
            variants={fadeUp}
            className="flex gap-4 rounded-2xl border border-border bg-surface p-5"
          >
            <IconBubble icon={inclusion.icon} size="sm" />
            <div>
              <h3 className="font-display text-lg font-semibold leading-snug">
                {inclusion.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                {inclusion.description}
              </p>
            </div>
          </AnimatedItem>
        ))}
      </AnimatedSection>

      <AnimatedSection className="mt-8" variants={fadeUp}>
        <div className="rounded-2xl border border-border bg-surface p-5 md:p-6">
          <h3 className="font-display text-lg font-semibold">
            Ce que l&apos;offre ne comprend pas
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-fg-muted">
            {OFFER_EXCLUSIONS.map((exclusion) => (
              <li key={exclusion} className="flex gap-2">
                <span aria-hidden className="text-brand-red">
                  ×
                </span>
                {exclusion}
              </li>
            ))}
          </ul>
        </div>
      </AnimatedSection>
    </Container>
  </Section>
)

export default Services
