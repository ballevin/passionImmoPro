// Image mental

// Client : 📝 “voici un nouvel appartement”
// API : 📨 reçoit les données
// Prisma :⚡ transforme en requête SQL
// PostgreSQL :💾 sauvegarde

import prisma from "@/app/lib/prisma"

// fonction appelée quand quelqu’un demande les données
export async function GET() {
    const appartements = await prisma.appartement.findMany();
    // renvoie des données JSON
    return Response.json(appartements)
}

export async function POST(request: Request) {
    // récupère les données envoyées par le formulaire
    const body = await request.json()

    // 🗣️ “crée une ligne SQL”
    const appartement = await prisma.appartement.create({
        // 👉 contient les données à enregistrer.
        data: {
            title: body.title,
            ville: body.ville,
            prix: body.prix
        }
    })

    return Response.json(appartement)
}



