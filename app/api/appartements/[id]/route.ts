import prisma from "../../../lib/prisma";

type RouteParams = {
    params: Promise<{id: string}>
}

export async function PUT(request: Request, {params}: RouteParams) {
    const { id } = await params;

    const body = await request.json()

    // call ORM to update data
    // crée SQL select Appartement where id = id updatevalue = data
    const appartement = await prisma.appartement.update({
        where: { id: Number(id)},
        data: {
            title: body.title,
            ville: body.ville,
            prix: body.prix
        }
        }
    )
    console.log("Appartement mise à jour :", appartement)
    return Response.json(appartement)
}

export async function DELETE(request: Request, {params}: RouteParams) {
    const {id} = await params;
    console.log(id)

    // call ORM to update data
    // crée SQL select Appartement where id = id updatevalue = data
    const appartement = await prisma.appartement.delete({
        where: { id: Number(id)},
        }
    )
    console.log("Appartement mise à jour :", appartement)
    return Response.json(appartement)
}