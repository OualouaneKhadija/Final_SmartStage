export default function Filtres({
  recherche, ville, villes, onRechercheChange, onVilleChange, onReinitialiser,
}) {
  const classeChamp =
    'w-full rounded-lg border border-ligne bg-white px-4 py-3 text-encre ' +
    'focus:border-majorelle focus:outline-none focus:ring-2 focus:ring-majorelle/30';

  return (
    <div className="-mt-12 rounded-2xl border border-ligne bg-white p-4 shadow-lg shadow-majorelle/10">
      <div className="grid gap-3 sm:grid-cols-[2fr_1fr_auto]">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-gris">Titre du stage</span>
          <input
            value={recherche}
            onChange={(e) => onRechercheChange(e.target.value)}
            placeholder="Ex : Data Science, React…"
            className={classeChamp}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-gris">Ville</span>
          <select
            value={ville}
            onChange={(e) => onVilleChange(e.target.value)}
            className={classeChamp}
          >
            <option value="">Toutes les villes</option>
            {villes.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </label>
        <button
          onClick={onReinitialiser}
          className="self-end rounded-lg border border-ligne px-5 py-3 font-medium text-encre
                     hover:bg-fond focus-visible:outline-2 focus-visible:outline-majorelle"
        >
          Réinitialiser
        </button>
      </div>
    </div>
  );
}
