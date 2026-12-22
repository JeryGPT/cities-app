import { City } from "@/data/types/cities"
import Link from "next/link"

type Props = Omit<City, "id" | "description"> & {
    isFavorite: boolean;
    onToggleFavorite: () => void;
}

export default function CityCard({ name, slug, country, continent, daily_cost_pln, isFavorite, onToggleFavorite }: Props) {
    return (
        <article className="flex flex-col gap-10 border-t border-neutral-900 pt-4 text-neutral-900 dark:border-neutral-100 dark:text-neutral-100">
            <header>
                <Link href={`/cities/${slug}`}>
                    <h3 className="text-3xl font-medium tracking-tight hover:text-blue-300 duration-300 ease-in-out">{name}</h3>
                </Link>
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                    {country}, {continent}
                </p>
            </header>

            <p className="flex items-baseline gap-2">
                <span className="text-6xl font-light tabular-nums tracking-tighter">{daily_cost_pln}</span>
                <span className="text-sm text-neutral-500 dark:text-neutral-400">zł / dzień</span>
            </p>

            <button
                type="button"
                onClick={onToggleFavorite}
                className={`self-start cursor-pointer text-sm transition-colors ${
                    isFavorite ? "text-red-500" : "text-neutral-500 hover:text-red-400"
                }`}
            >
                <span aria-hidden="true">{isFavorite ? "♥" : "♡"} </span>
                {isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
            </button>
        </article>
    )
}