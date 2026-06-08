"use client";
import { SubmitEvent, useState } from "react";
import { IAppartement } from "@/app/model/modelAppartement";
import { useRouter } from "next/navigation";

export default function UpdateAppartementForm({appartement}: {appartement: IAppartement}) {
    const { id } = appartement
    const [title, setTitle] = useState(appartement?.title)
    const [ville, setVille] = useState(appartement?.ville)
    const [prix, setPrix] = useState(appartement?.prix)
    const router = useRouter()

    const styleInput = {borderRadius: "10px",
                        border: "2px solid gray",
                        padding:"10px",
                        marginRight: "12px"}
    
async function handleSubmit(event: SubmitEvent) {
        console.log("Envoie de la donnée")
        event.preventDefault()
                // /api/appartements/2
        const response = await fetch(`/api/appartements/${id}`, {
            method: "PUT",

            // informe le serveur que le contenu envoyé est du JSON.
            headers: {
                "Content-Type":
                        "application/json",
            },
            // contient les nouvelles valeurs.
            body: JSON.stringify({title, ville, prix})  
        })

        if (response.ok) {
            router.push('/')
            router.refresh()
        }

    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" 
                   value={title} 
                   onChange={(e) => setTitle(e.target.value)}
                   style={styleInput}/>

            <input type="text" value={ville}
                   onChange={(e) => setVille(e.target.value)}
                   style={styleInput}/>

            <input type="number"
                   value={prix}
                   onChange={(e) => setPrix(Number(e.target.value))}
                   style={styleInput}/>

            <button style={{width: "170px",backgroundColor:"gray",color:"whitesmoke",
                            letterSpacing:"5px", padding: "10px", borderRadius:"10px", 
                            border: "1px solid green", cursor:"pointer", }} type="submit">
                Sauvegarder
            </button>
        </form>
    )
}