"use client"
import { useContext } from "react";
import { IAppartement } from "../model/modelAppartement";
import { FavoriContext } from "../context/FavorisContext";

export default function FavorisAppartement ({appartements}: {appartements: IAppartement[]}) {

    const context = useContext(FavoriContext)

    if (!context) {
        throw new Error("Context obliglatoire")
    }

    const { favoris } = context

    const favorisAppartements = appartements.filter(appart => favoris.includes(appart.id))

    return (
        <main style={{ margin: "auto 20px"}}>
            <h1 style={{display: "inline", marginBottom: "1rem", textDecoration:
                        "underline","textDecorationSkipInk": "auto"}}>
                            Mes Favoris </h1> <span>{`  ❤️`}</span>

            {favorisAppartements.map((appartement) => (
                <div key={appartement.id} style={{marginTop: "18px"}}>
                    <h3>{appartement.title}</h3>

                    <p>{appartement.ville}</p>

                    <p>{appartement.prix.toLocaleString("fr-FR")} FCFA</p>
                </div>
            ))}
        </main>
    )
}