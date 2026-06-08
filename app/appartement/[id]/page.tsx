
import prisma from "@/app/lib/prisma"
import { IAppartement } from "@/app/model/modelAppartement"
import Image from "next/image"
import Link from "next/link"
import DeleteButton from "./deleteButton"

type Props = { params: {id: string}}

export default async function Appartementpage({params,}: Props) {
    const {id} = params;

    const appartement: IAppartement | null = await prisma.appartement.findUnique({
        where: {
        id: Number(id)
    }})

    if (!appartement) {
        return (
            <main>
                <h1>Appartement introuvable</h1>
            </main>
        )
    }
    return (
        <main style={{padding: "20px", border: "1px solid #ccc", borderRadius: "12px"}}>
            <Image
                src={"/appartement.webp"}
                width={300}
                height={100}
                alt="appartement"/>
            <h1>Appartement : {appartement?.id}</h1>

            <p>Ville : {appartement?.ville}</p>

            <p>Prix : {Number(appartement.prix).toLocaleString("fr-FR")} FCFA</p>

            <div style={{marginTop: "1rem"}}>
                <Link href={`/appartement/${id}/modifier`}
                      style={{width: "250px", padding: "15px", 
                              border: "1px solid #ccc", 
                              borderRadius: "10px", marginTop: "1rem",
                              marginRight: "24px"}}>
                    modifier
                </Link>

                <DeleteButton id={appartement?.id} ></DeleteButton>
            </div>

        </main>
    )
}