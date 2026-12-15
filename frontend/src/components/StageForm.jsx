import { useState } from 'react';

// Fenêtre (modale) d'ajout ou de modification d'une offre
export default function StageForm({ stageInitial, onEnregistrer, onAnnuler }) {
  const [formulaire, setFormulaire] = useState({
    titre: stageInitial?.titre ?? '',
    entreprise: stageInitial?.entreprise ?? '',
    ville: stageInitial?.ville ?? '',
    domaine: stageInitial?.domaine ?? '',
    duree: stageInitial?.duree ?? '',
    description: stageInitial?.description ?? '',
  });

  function handleChange(e) {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onEnregistrer(formulaire);
  }

  const classeChamp =
    'mt-1 w-full rounded-lg border border-ligne bg-white px-4 py-2.5 text-encre ' +
    'focus:border-majorelle focus:outline-none focus:ring-2 focus:ring-majorelle/30';
  const classeLabel = 'block text-sm font-medium text-gris';

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-encre/40" onClick={onAnnuler}></div>

      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titre-formulaire"
        className="relative max-h-full w-full max-w-2xl overflow-y-auto rounded-t-2xl
                   bg-white p-6 shadow-2xl sm:rounded-2xl"
      >
        <h2 id="titre-formulaire" className="font-display text-2xl font-bold text-encre">
          {stageInitial ? "Modifier l'offre" : 'Nouvelle offre de stage'}
        </h2>
        <p className="mt-1 text-sm text-gris">Tous les champs sont obligatoires.</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className={`${classeLabel} sm:col-span-2`}>
            Titre
            <input name="titre" value={formulaire.titre} onChange={handleChange}
              maxLength={150} required className={classeChamp} />
          </label>
          <label className={classeLabel}>
            Entreprise
            <input name="entreprise" value={formulaire.entreprise} onChange={handleChange}
              maxLength={100} required className={classeChamp} />
          </label>
          <label className={classeLabel}>
            Ville
            <input name="ville" value={formulaire.ville} onChange={handleChange}
              maxLength={100} required className={classeChamp} />
          </label>
          <label className={classeLabel}>
            Domaine
            <input name="domaine" value={formulaire.domaine} onChange={handleChange}
              maxLength={100} required className={classeChamp} />
          </label>
          <label className={classeLabel}>
            Durée
            <input name="duree" value={formulaire.duree} onChange={handleChange}
              placeholder="Ex : 3 mois" maxLength={50} required className={classeChamp} />
          </label>
          <label className={`${classeLabel} sm:col-span-2`}>
            Description
            <textarea name="description" value={formulaire.description} onChange={handleChange}
              rows={4} required className={classeChamp} />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onAnnuler}
            className="rounded-lg px-4 py-2.5 font-medium text-gris hover:bg-fond
                       focus-visible:outline-2 focus-visible:outline-majorelle">
            Annuler
          </button>
          <button type="submit"
            className="rounded-lg bg-majorelle px-5 py-2.5 font-semibold text-white
                       hover:bg-majorelle-fonce focus-visible:outline-2
                       focus-visible:outline-offset-2 focus-visible:outline-majorelle">
            {stageInitial ? 'Enregistrer les modifications' : "Publier l'offre"}
          </button>
        </div>
      </form>
    </div>
  );
}
