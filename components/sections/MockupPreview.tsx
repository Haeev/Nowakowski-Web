/**
 * Illustration décorative : une maquette de site d'artisan dans un cadre de
 * téléphone, dessinée en CSS. Entreprise fictive, aucune image à charger.
 */
const MockupPreview = () => (
  <div
    aria-hidden
    className="relative mx-auto w-full max-w-[300px] select-none lg:ml-auto lg:mr-0"
  >
    <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-brand opacity-20 blur-2xl" />
    <div className="rounded-[2.2rem] border border-border-strong bg-surface p-2.5 shadow-brand">
      <div className="overflow-hidden rounded-[1.7rem] bg-white text-neutral-900">
        <div className="flex items-center justify-between bg-[#1A3A5C] px-4 py-3 text-white">
          <span className="font-display text-sm font-bold">
            Votre entreprise
          </span>
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold">
            Appeler
          </span>
        </div>
        <div className="bg-[#1A3A5C] px-4 pb-6 pt-3 text-white">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-white/70">
            Votre métier · Votre ville
          </p>
          <p className="mt-2 font-display text-xl font-bold leading-tight">
            Dépannage et installation, devis rapide.
          </p>
          <span className="mt-4 inline-block rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#1A3A5C]">
            Demander un devis
          </span>
        </div>
        <div className="space-y-3 px-4 py-5">
          {["Prestations", "Zone d'intervention", "Avis et réalisations"].map(
            (label) => (
              <div
                key={label}
                className="rounded-xl border border-neutral-200 px-3 py-2.5"
              >
                <p className="text-[11px] font-bold">{label}</p>
                <div className="mt-2 h-1.5 w-4/5 rounded-full bg-neutral-200" />
                <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-neutral-200" />
              </div>
            ),
          )}
          <div className="flex items-center justify-between rounded-xl bg-neutral-100 px-3 py-2.5 text-[11px] font-semibold">
            <span>FR · DE</span>
            <span className="rounded-full bg-[#AB19F5] px-3 py-1 text-white">
              Commander
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default MockupPreview
