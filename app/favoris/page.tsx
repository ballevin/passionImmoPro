
import { IAppartement } from "../model/modelAppartement";
import FavorisAppartement from "./favorisAppartement";

async function getAppartements(): Promise<IAppartement[]> {
    const response = await fetch("http://localhost:3000/api/appartements");
    return response.json()
}

const appartements = await getAppartements()

export default function FavorisPage() {

    return (
        <FavorisAppartement appartements={appartements} />
    )
}

