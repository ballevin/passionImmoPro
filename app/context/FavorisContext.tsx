"use client";
import { createContext, useState, useEffect } from "react";

type FavoriContextType = {
    favoris: number[],
    toogleFavori: (id: number) => void,
}

export const FavoriContext = createContext<FavoriContextType | null>(null);


export default function FavorisProvider({children,}: {children: React.ReactNode}) {

    const [favoris, setFavoris] = useState<number[]>([])

    useEffect(() => {
        // vérifie qu’on est côté navigateur
            const savedFavoris = localStorage.getItem("favoris");

            // transforme le texte sauvegardé en tableau
            if (savedFavoris) {
                setFavoris(JSON.parse(savedFavoris))
            }
    }, [])

    useEffect(() => {
        localStorage.setItem("favoris", JSON.stringify(favoris))
        console.log(`"favoris" - ${localStorage.getItem("favoris")}`)
    // exécute seulement au démarrage
    }, [favoris])


    function toogleFavori(id: number) {
        if (favoris.includes(id)) {
            setFavoris(favoris.filter(key => key !== id)) 

        } else {
            setFavoris([...favoris, id])
            console.log(favoris)
        }
    }


    return (
        <FavoriContext.Provider
            value={{
                favoris,
                toogleFavori,
            }}>
                <div>
                    {children}
                </div>
        </FavoriContext.Provider>
    )
}