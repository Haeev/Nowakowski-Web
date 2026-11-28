import Tarifs from "../Tarifs"

type LocalPricingTeaserProps = {
  city: string
}

/** Même offre et même prix que l'accueil, avec un titre local. */
const LocalPricingTeaser = ({ city }: LocalPricingTeaserProps) => (
  <Tarifs cityLabel={city === "Moselle-Est" ? "en Moselle-Est" : `à ${city}`} />
)

export default LocalPricingTeaser
