
    "use client";

    import { useRouter } from "next/navigation";
    import { SubmitEvent, useState } from "react";

    export default function SearchBar() {

        const [ville, setVille] = useState("");
        const [prixMax, setPrixMax] = useState("");

        const router = useRouter()
        function handleSubmit(event:SubmitEvent) {
            event.preventDefault();

            router.push(`/?ville=${ville}&prixMax=${prixMax}`, {scroll: false})
        }
        return (

            <form onSubmit={handleSubmit} className=" bg-white rounded-2xl shadow-xl p-4 flex flex-col
                                                      md:flex-row gap-4 max-w-4xl ">
            <input type="text" placeholder="📍 Ville" value={ville}
                    onChange={(e) =>
                        setVille(e.target.value)
                }
                className=" flex-1 border border-gray-200 rounded-xl px-4 py-3
                            outline-none focus:ring-2 focus:ring-blue-500 text-black"/>

            <input type="number" placeholder="💰 Prix maximum" value={prixMax}
                    onChange={(e) =>
                        setPrixMax(e.target.value)
                    }
                    className=" flex-1 border border-gray-200 rounded-xl px-4 py-3
                                outline-none focus:ring-2 focus:ring-blue-500 text-black"/>

            <button
                type="submit"
                className="
                    bg-blue-600
                    text-white
                    px-8
                    py-3
                    rounded-xl
                    font-semibold
                    hover:bg-blue-700
                    transition
                "
            >
                Rechercher
            </button>

        </form>
        );
    }
