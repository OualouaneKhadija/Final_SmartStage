import { IconeLieu, IconeDuree } from './Icones';

// Panneau latéral qui affiche le détail d'une offre
export default function StageDetails({ stage, onFermer, onModifier, onSupprimer }) {
  return (
    <div className="fixed inset-0 z-20 flex justify-end">
      {/* Fond sombre : un clic dessus ferme le panneau */}
      <div className="absolute inset-0 bg-encre/40" onClick={onFermer}></div>

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="titre-detail"
        className="panneau relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="bg-majorelle px-6 pt-6 pb-8 text-white">
          <button
            onClick={onFermer}
            className="rounded-lg bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20
                       focus-visible:outline-2 focus-visible:outline-white"
          >
            Fermer
          </button>
          <p className="mt-6 text-white/80">{stage.entreprise}</p>
          <h2 id="titre-detail" className="mt-1 font-display text-3xl leading-tight font-bold">
            {stage.titre}
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <dl className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-fond p-4">
              <dt className="flex items-center gap-1.5 text-sm text-gris"><IconeLieu /> Ville</dt>
              <dd className="mt-1 font-semibold text-encre">{stage.ville}</dd>
            </div>
            <div className="rounded-xl bg-fond p-4">
              <dt className="flex items-center gap-1.5 text-sm text-gris"><IconeDuree /> Durée</dt>
              <dd className="mt-1 font-semibold text-encre">{stage.duree}</dd>
            </div>
            <div className="col-span-2 rounded-xl bg-fond p-4">
              <dt className="text-sm text-gris">Domaine</dt>
              <dd className="mt-1 font-semibold text-encre">{stage.domaine}</dd>
            </div>
          </dl>

          <h3 className="mt-8 font-display text-lg font-semibold text-encre">Missions du stage</h3>
          <p className="mt-2 leading-relaxed text-gris">{stage.description}</p>
        </div>

        <div className="flex gap-2 border-t border-ligne px-6 py-4">
          <button
            onClick={() => onModifier(stage)}
            className="flex-1 rounded-lg bg-majorelle px-4 py-3 font-semibold text-white
                       hover:bg-majorelle-fonce focus-visible:outline-2
                       focus-visible:outline-offset-2 focus-visible:outline-majorelle"
          >
            Modifier l'offre
          </button>
          <button
            onClick={() => onSupprimer(stage.id)}
            className="rounded-lg border border-red-200 px-4 py-3 font-medium text-red-700
                       hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-700"
          >
            Supprimer
          </button>
        </div>
      </aside>
    </div>
  );
}
