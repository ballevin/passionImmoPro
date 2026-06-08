import { PrismaClient } from "../generated/prisma/client";

// représente la mémoire globale de Node.js
// 🔄 les fichiers se rechargent souvent. ❌ Prisma peut créer plusieurs connexions PostgreSQL.
// 👉 “stockons Prisma dans la mémoire globale” pour le réutiliser 😎

const globalForPrisma = 
// 🗣️ “fais-moi confiance, je connais la structure exacte” (as unknown as)
// Ainsi 👉 l’objet global peut contenir : soit un PrismaClient ✅ soit undefined ❌
    globalThis as unknown as { prisma: PrismaClient | undefined };

// 🧠 ?? 👉 signifie : “si gauche existe → utilise-la, sinon → utilise droite”
// “y a-t-il déjà un assistant Prisma ?” ✅ Oui → réutiliser ❌ Non → créer

const prisma = globalForPrisma.prisma ?? new PrismaClient();

// 🧠 NODE_ENV 👉 indique le mode de l’application : "development" 🛠️ "production" 🚀
// 👉 seulement en développement, sauvegarde Prisma globalement.

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}

export default prisma;