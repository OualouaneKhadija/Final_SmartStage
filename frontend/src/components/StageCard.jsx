import { IconeLieu, IconeDuree } from './Icones';

export default function StageCard({ stage, onVoirDetails, onModifier, onSupprimer }) {
  return (
    <article
      onClick={() => onVoirDetails(stage.id)}
      className="flex cursor-pointer flex-col rounded-2xl border border-ligne bg-white p-5
                 hover:border-majorelle"
    >
      <div className="flex items-start gap-4">
        {/* Initiale de l'entreprise */}
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl
                        bg-majorelle-clair font-display text-xl font-bold text-majorelle">
          {stage.entreprise.charAt(0)}
        </div>
        <div>
          <h3 className="font-display text-lg leading-snug font-semibold text-encre">
            {stage.titre}
          </h3>
          <p className="text-sm text-gris">{stage.entreprise}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gris">
        <span className="inline-flex items-center gap-1.5"><IconeLieu /> {stage.ville}</span>
        <span className="inline-flex items-center gap-1.5"><IconeDuree /> {stage.duree}</span>
      </div>

      <p className="mt-4 mb-5 w-fit rounded-md bg-fond px-2.5 py-1 text-xs font-medium text-encre">
        {stage.domaine}
      </p>

      <div className="mt-auto flex items-center gap-2 border-t border-ligne pt-4">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onVoirDetails(stage.id);
          }}
          className="rounded-lg bg-majorelle px-4 py-2 text-sm font-semibold text-white
                     hover:bg-majorelle-fonce focus-visible:outline-2
                     focus-visible:outline-offset-2 focus-visible:outline-majorelle"
        >
          Voir le détail
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onModifier(stage);
          }}
          className="rounded-lg px-3 py-2 text-sm font-medium text-gris hover:bg-fond
                     hover:text-encre focus-visible:outline-2 focus-visible:outline-majorelle"
        >
          Modifier
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSupprimer(stage.id);
          }}
          className="ml-auto rounded-lg px-3 py-2 text-sm font-medium text-red-700
                     hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-700"
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}
