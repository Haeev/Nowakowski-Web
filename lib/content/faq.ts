import { OFFER, OFFER_LABELS } from "./offer"

export type FaqItem = {
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Combien coûte un site web pour artisan en Moselle ?",
    answer: `${OFFER_LABELS.priceLine}. Ce prix comprend un site de ${OFFER.pageCount} pages, le nom de domaine à votre nom, l'hébergement, la maintenance, les modifications par simple message, la remise au propre de votre fiche Google et une version allemande. TVA non applicable, art. 293 B du CGI.`,
  },
  {
    question: "Pourquoi le site est-il déjà fait avant que je commande ?",
    answer:
      "Parce qu'un site se juge en le regardant. Je prépare une maquette à partir de ce que votre entreprise affiche déjà publiquement (nom, métier, ville), sans votre logo ni vos photos. Vous la regardez. Si elle vous convient, vous commandez. Sinon, vous ne me devez rien.",
  },
  {
    question: "Suis-je engagé longtemps ?",
    answer: `Non. L'engagement est de ${OFFER.commitmentMonths} mois au plus. Ensuite vous arrêtez quand vous voulez, par simple message, sans frais. Vous gardez votre nom de domaine et vous recevez tous les fichiers du site.`,
  },
  {
    question: "Comment se passent la commande et le paiement ?",
    answer: `Tout se fait en ligne, depuis le bouton Commander de votre maquette. Vous lisez les conditions générales de vente, vous les acceptez, puis vous payez par carte sur une page sécurisée Stripe : ${OFFER.setupPrice} € à la commande, puis ${OFFER.monthlyPrice} € par mois à partir du mois suivant.`,
  },
  {
    question: "En combien de temps le site est-il en ligne ?",
    answer: `Sous ${OFFER.goLiveDays} jours après la commande. Vos textes et vos photos s'ajoutent ensuite par simple message, au fur et à mesure.`,
  },
  {
    question: "Le nom de domaine est-il vraiment à moi ?",
    answer:
      "Oui. Il est enregistré à votre nom, avec vos coordonnées. Si vous arrêtez l'abonnement, vous le gardez et vous pouvez le confier à qui vous voulez.",
  },
  {
    question: "Les adresses e-mail sont-elles incluses ?",
    answer:
      "Non, et c'est voulu. Une boîte e-mail en panne bloque vos devis et vos clients : je préfère ne pas vous faire dépendre de moi pour ça. Vous gardez votre adresse actuelle, et le formulaire du site y envoie les demandes.",
  },
  {
    question: "Puis-je modifier mon site moi-même ?",
    answer:
      "Pas besoin. Vous m'envoyez un message avec ce que vous voulez changer (un tarif, un horaire, une photo, une prestation) et je le mets en ligne. C'est compris dans l'abonnement. Pas d'interface à apprendre, pas de risque de casser quelque chose.",
  },
  {
    question: "Mon site sera-t-il premier sur Google ?",
    answer:
      "Je ne le promets pas, et je vous conseille de vous méfier de ceux qui le promettent. Ce que je livre se vérifie : un site rapide, lisible sur téléphone, avec des titres et des informations propres, et une fiche Google à jour. Vous pouvez mesurer la vitesse et l'accessibilité vous-même avec l'outil d'audit gratuit de ce site.",
  },
  {
    question: "À quoi sert la version allemande ?",
    answer:
      "En Moselle-Est, une partie de vos clients habite de l'autre côté de la frontière. Le site existe en français et en allemand, sans supplément, pour qu'un client sarrois comprenne ce que vous faites et comment vous joindre.",
  },
  {
    question: "Qu'est-ce que la remise au propre de la fiche Google ?",
    answer:
      "Votre fiche d'établissement Google est souvent la première chose qu'un client voit. Je vérifie et corrige avec vous les horaires, le téléphone, les catégories, la zone d'intervention et le lien vers le site. La fiche reste la vôtre, sur votre compte.",
  },
  {
    question: "Que se passe-t-il si j'arrête ?",
    answer: `Après les ${OFFER.commitmentMonths} premiers mois, vous résiliez par simple message, sans frais. Vous recevez les fichiers de votre site et vous conservez votre nom de domaine. Rien n'est retenu.`,
  },
  {
    question: "Faut-il un appel ou un rendez-vous pour commander ?",
    answer:
      "Non. Tout se fait en ligne et par écrit : vous regardez la maquette, vous commandez sur la page de commande, puis nous échangeons par e-mail ou par WhatsApp. Je réponds sous 48 heures ouvrées. Vous gardez une trace écrite de tout ce qui est convenu.",
  },
  {
    question: "Que dois-je fournir après la commande ?",
    answer:
      "Les informations pour enregistrer le nom de domaine à votre nom (identité et adresse de l'entreprise), vos textes et vos photos si vous voulez remplacer ceux de la maquette, votre logo si vous en avez un, et un accès à votre fiche Google. Vous envoyez le tout par message, à votre rythme.",
  },
  {
    question: "Intervenez-vous uniquement à Forbach ?",
    answer:
      "Je travaille surtout en Moselle-Est : Forbach, Stiring-Wendel, Sarreguemines, Saint-Avold, et jusqu'à Metz. Tout se fait à distance et par écrit : e-mail, formulaire ou WhatsApp.",
  },
  {
    question: "Et si j'ai besoin de plus qu'un site de cinq pages ?",
    answer:
      "Une boutique en ligne, une prise de rendez-vous, un espace client : c'est possible, sur devis, après un échange par écrit. L'offre à prix fixe couvre le site vitrine.",
  },
]
