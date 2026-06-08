"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AjouterPage() {
    const [title, setTitle] = useState("");
    const [ville, setVille] = useState("");
    const [prix, setPrix] = useState(0);
    const router = useRouter()

    async function ajouterAppartement(
        e: React.SubmitEvent
    ) {
        // Empeche au navigateur de recharger la page
        e.preventDefault();

        // app/api/appartements/route.ts
        const response = await fetch("/api/appartements", {
            // Exécute export async function POST()
            method: "POST",
            // Indique au serveur Je t'envoie du JSON
            headers: {
                "Content-Type": "application/json",
            },

            // convertir un objet JavaScript en texte JSON
            // '{"title":"Appartement Bastos","ville":"Yaoundé","prix":120000}'
            // chaîne JSON qui peut être envoyée dans une requête HTTP.
            body: JSON.stringify({
                title,
                ville,
                prix,
            }),
        });

        console.log("Appartement ajouté 😎", await response.json());

        if (response.ok) {
            router.push('/')
            router.refresh()
        }
    }
    const style = {
        border: "1px solid black",
        padding: "4px",
        marginRight: "15px",
        borderRadius: "10px"
    }
    return (
        <main style={{paddingLeft: "20px"}}>
            <h1>Ajouter un appartement 🏠</h1>

            <form onSubmit={ajouterAppartement}>
                <input
                    type="text"
                    placeholder="Titre"
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                    style={style}
                />

                <input
                    type="text"
                    placeholder="Ville"
                    value={ville}
                    onChange={(e) =>
                        setVille(e.target.value)
                    }
                    style={style}
                />

                <input
                    type="number"
                    placeholder="Prix"
                    value={prix}
                    onChange={(e) =>
                        setPrix(Number(e.target.value))
                    }
                    style={style}
                />

                <button type="submit" style={{backgroundColor: "lightgray",
                                              color: "white",
                                              fontWeight: "800px",
                                              padding: "4px",
                                              width: "100px",
                                              borderRadius: "10px"}}>
                    Ajouter
                </button>
            </form>
        </main>
    );
}