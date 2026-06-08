import Appartement from "./appartement";
// import { IAppartement } from "./model/modelAppartement";
import SearchBar from "./components/searchBar";
import prisma from "./lib/prisma";

// async function getAppartements(): Promise<IAppartement[]> {
//   const response = await fetch("http://localhost:3000/api/appartements",{cache: "no-store"})
//   return response.json()
// }

export default async function Home(
  {searchParams,}: {searchParams: Promise<
                    {ville?: string,
                      prixMax?: number}>

                }) {

  // /-Étape 1 Ajoute juste après la signature du composant :
  // On recupère les paramètres depuis la navigation 
  const {ville, prixMax } = await searchParams

  const appartements = await prisma.appartement.findMany({
    where: {
      ville: ville || undefined,
      prix: prixMax ?  { lte: Number(prixMax) } : undefined
  
    }
  })

  return (

      <main className="min-h-screen bg-slate-100">
        {/* {HEORO} */}
        <section className="bg-slate-900 text-white py-20">
          <div
            className="max-w-7xl mx-auto px-6">

            <h1 className="text-4xl md:text-6xl font-bold">
              Trouvez votre futur logement
            </h1>

            <p className="mt-6 text-lg text-slate-300">
              Appartements disponibles
              partout au Cameroun.
            </p>

            <div className="mt-10">
              <SearchBar />
            </div>

          </div>

        </section>
         {/* LISTE */}

      <section
        className="
          max-w-7xl
          mx-auto
          px-6
          py-16
        "
      >

        <h2
          className="
            text-3xl
            font-bold
            mb-10
          "
        >
          Nos appartements
        </h2>

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-8
          "
        >

          {appartements.map(
            (appartement) => (
              <Appartement
                key={appartement.id}
                {...appartement}
              />
            )
          )}

        </div>

      </section>

      </main>
  );
}
