"use client";
import { useContext, useState } from "react";
import { IAppartement } from "./model/modelAppartement";
import Link from "next/link";
import { FavoriContext } from "./context/FavorisContext";

export default function Appartement(props: IAppartement) {
    // const [favori, setFavori] = useState(false)
    const context = useContext(FavoriContext)

    if (!context) {
        throw new Error("FavorisContext doit etre utilisé dans FavorisProvider")
    }

    const {favoris, toogleFavori } = context

    const isFavori = favoris.includes(props.id)


    // function toogleFavori() {
    //     setFavori(!favori)
    // }
    return (
        <Link href={`/appartement/${props.id}`}>
            <div style={{paddingTop: "12px"}}> 
                <h3>
                    {props.title} {" "}
                    {/* {favori ? "❤️" : "🤍"} */}
                </h3>

                <p>Ville : {props.ville} </p>
                <p>Prix : {props.prix.toLocaleString("fr-FR")} FCFA</p>

                <button onClick={(e)  => {
                    e.preventDefault();
                    // toogleFavori();
                    toogleFavori(props.id);
                }} style={{backgroundColor: "blue", color: "white",
                           padding: "12px", borderRadius: "10px"}}>
                    {isFavori ?  "❤️" : "🤍"}
                </button>

            </div>
        </Link>

    )
}