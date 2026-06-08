// Server Component 

import prisma from "@/app/lib/prisma"
import UpdateAppartementForm from "./upadateAppartementForm";
type ParamsId = {
    params: Promise<{id: string}>}

export default async function Page({params}: ParamsId) {

    const { id } = await params
    const appartemnt = await prisma.appartement.findUnique({
        where: {id: Number(id)}
    });

    if (!appartemnt) {
        return (
             <main>
                <h1>
                    Appartement introuvable
                </h1>
            </main>
        )
    }
    return (
        <UpdateAppartementForm appartement={appartemnt} />
    )
}