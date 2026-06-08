import Link from "next/link"

export default function Navbar() {

    return (
        <nav style={{
            display: "flex",
            gap: "20px",
            padding: "20px",
            borderRadius: "1px solid #ccc"
        }}>
            <Link href="/"> Acceuil </Link>
            <Link href={`/favoris`} style={{cursor: "pointer",}}>❤️ Favoris </Link>
            <Link href="/contact"> Contact </Link>
            <Link href={"/appartement/ajouter"}>➕ Ajouter Appartement</Link>
        </nav>
    )
}