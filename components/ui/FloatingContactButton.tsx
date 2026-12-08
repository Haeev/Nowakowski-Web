import Link from "next/link"
import { MessageSquareText } from "lucide-react"

/**
 * Bouton flottant sur téléphone. La vente se fait par écrit : il mène au
 * formulaire de contact, jamais à un appel.
 */
const FloatingContactButton = () => (
  <Link
    href="/#contact"
    aria-label="Écrire à Nowakowski Web"
    className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-brand transition-transform duration-200 hover:scale-105 md:hidden"
  >
    <MessageSquareText className="h-5 w-5" aria-hidden />
  </Link>
)

export default FloatingContactButton
