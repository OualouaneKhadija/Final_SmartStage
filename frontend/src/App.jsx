import { useEffect, useState } from 'react';
import Header from './components/Header';
import Filtres from './components/Filtres';
import StageCard from './components/StageCard';
import StageDetails from './components/StageDetails';
import StageForm from './components/StageForm';
import {
  getStages,
  getStageById,
  createStage,
  updateStage,
  deleteStage,
} from './services/stageService';

export default function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [ville, setVille] = useState('');
  const [stageSelectionne, setStageSelectionne] = useState(null);
  const [erreurAction, setErreurAction] = useState('');
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [stageAModifier, setStageAModifier] = useState(null);

  // Chargement des offres au montage du composant
  useEffect(() => {
    async function chargerStages() {
      try {
        setStages(await getStages());
      } catch {
        setErreur('Impossible de charger les offres. Vérifiez que le serveur NestJS est démarré, puis actualisez la page.');
      } finally {
        setLoading(false);
      }
    }
    chargerStages();
  }, []);

  async function voirDetails(id) {
    setErreurAction('');
    try {
      const stage = await getStageById(id);
      if (stage) {
        setStageSelectionne(stage);
      } else {
        setErreurAction("Cette offre n'existe plus. Actualisez la page pour mettre la liste à jour.");
      }
    } catch {
      setErreurAction('Impossible de charger le détail de cette offre.');
    }
  }

  function ouvrirAjout() {
    setStageAModifier(null);
    setAfficherFormulaire(true);
  }

  function ouvrirModification(stage) {
    setStageSelectionne(null);
    setStageAModifier(stage);
    setAfficherFormulaire(true);
  }

  function fermerFormulaire() {
    setStageAModifier(null);
    setAfficherFormulaire(false);
  }

  async function enregistrerStage(donnees) {
    setErreurAction('');
    try {
      if (stageAModifier) {
        await updateStage(stageAModifier.id, donnees);
      } else {
        await createStage(donnees);
      }
      fermerFormulaire();
      setStages(await getStages()); // actualiser la liste
    } catch (e) {
      setErreurAction(e.message);
    }
  }

  async function supprimerStage(id) {
    if (!window.confirm('Voulez-vous vraiment supprimer cette offre ?')) return;
    setErreurAction('');
    try {
      await deleteStage(id);
      setStageSelectionne(null);
      setStages(await getStages()); // actualiser la liste
    } catch (e) {
      setErreurAction(e.message);
    }
  }

  function reinitialiser() {
    setRecherche('');
    setVille('');
  }

  // Liste des villes sans doublons, construite à partir des offres
  const villes = [...new Set(stages.map((stage) => stage.ville))];

  const stagesFiltres = stages.filter((stage) => {
    const texte = recherche.toLowerCase();
    const correspondRecherche = stage.titre.toLowerCase().includes(texte);
    const correspondVille = ville === '' || stage.ville === ville;
    return correspondRecherche && correspondVille;
  });

  return (
    <div className="min-h-screen bg-fond font-sans text-encre">
      <Header nombreOffres={stages.length} onAjouter={ouvrirAjout} />

      <main className="mx-auto max-w-6xl px-4 pb-16">
        <Filtres
          recherche={recherche}
          ville={ville}
          villes={villes}
          onRechercheChange={setRecherche}
          onVilleChange={setVille}
          onReinitialiser={reinitialiser}
        />

        {erreurAction && (
          <p role="alert" className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800">
            {erreurAction}
          </p>
        )}

        {loading && <p className="mt-10 text-gris">Chargement des offres…</p>}

        {erreur && (
          <p role="alert" className="mt-10 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800">
            {erreur}
          </p>
        )}

        {!loading && !erreur && (
          <>
            <h2 className="mt-10 mb-4 font-display text-2xl font-bold">
              {stagesFiltres.length} offre(s) trouvée(s)
            </h2>

            {stagesFiltres.length === 0 && (
              <div className="rounded-2xl border border-dashed border-ligne bg-white px-6 py-12 text-center">
                <p className="font-display text-lg font-semibold">Aucune offre ne correspond à votre recherche.</p>
                <p className="mt-1 text-gris">Essayez un autre titre ou une autre ville.</p>
                <button
                  onClick={reinitialiser}
                  className="mt-5 rounded-lg bg-majorelle px-4 py-2 font-semibold text-white hover:bg-majorelle-fonce"
                >
                  Afficher toutes les offres
                </button>
              </div>
            )}

            <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {stagesFiltres.map((stage) => (
                <StageCard
                  key={stage.id}
                  stage={stage}
                  onVoirDetails={voirDetails}
                  onModifier={ouvrirModification}
                  onSupprimer={supprimerStage}
                />
              ))}
            </section>
          </>
        )}
      </main>

      {stageSelectionne && (
        <StageDetails
          stage={stageSelectionne}
          onFermer={() => setStageSelectionne(null)}
          onModifier={ouvrirModification}
          onSupprimer={supprimerStage}
        />
      )}

      {afficherFormulaire && (
        <StageForm
          key={stageAModifier ? stageAModifier.id : 'nouveau'}
          stageInitial={stageAModifier}
          onEnregistrer={enregistrerStage}
          onAnnuler={fermerFormulaire}
        />
      )}
    </div>
  );
}
