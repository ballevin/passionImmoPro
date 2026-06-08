"use client"
import Link from "next/link"
export default function DeleteButton({id}: {id: number}) {
    async function handleSubmit() {

        await fetch(`/api/appartements/${id}`, {
            method: "DELETE"
        })
    }
    
    return (
        <span style={{width: "250px", padding: "15px", 
                     border: "1px solid #ccc", 
                     borderRadius: "10px", marginTop: "1rem"}}>
            <button onClick={handleSubmit}>
                    🗑️ supprimer
            </button>
        </span>

    )
}