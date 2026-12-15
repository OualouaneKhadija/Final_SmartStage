export default function Header({ nombreOffres, onAjouter }) {
  return (
    <header className="bg-majorelle text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <p className="font-display text-xl font-bold">SmartStage</p>
        <button
          onClick={onAjouter}
          className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-majorelle
                     hover:bg-majorelle-clair focus-visible:outline-2
                     focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Ajouter une offre
        </button>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 sm:pt-14">
        <h1 className="max-w-2xl font-display text-4xl leading-tight font-bold sm:text-5xl">
          Trouvez le stage qui lance votre parcours.
        </h1>
        <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
          Consultez les offres des entreprises partenaires, filtrez par ville
          et gérez les annonces en un seul endroit.
        </p>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm">
          <span className="h-2 w-2 rounded-full bg-safran" aria-hidden="true"></span>
          {nombreOffres} offre(s) ouverte(s)
        </p>
      </div>
    </header>
  );
}
