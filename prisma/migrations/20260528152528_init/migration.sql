-- CreateTable
CREATE TABLE "Appartement" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "ville" TEXT NOT NULL,
    "prix" INTEGER NOT NULL,

    CONSTRAINT "Appartement_pkey" PRIMARY KEY ("id")
);
