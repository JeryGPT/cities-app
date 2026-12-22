"use client"

import { City } from "@/data/types/cities"

type CityPreview = Omit<City, "id" | "slug" | "description">

export default function CityCard({ name, country, continent, daily_cost_pln }: CityPreview) {
    return (
        <article className="flex flex-col gap-10 border-t border-neutral-900 pt-4 text-neutral-900 dark:border-neutral-100 dark:text-neutral-100">
            <header>
                <h3 className="text-3xl font-medium tracking-tight">{name}</h3>
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                    {country}, {continent}
                </p>
            </header>

            <p className="flex items-baseline gap-2">
                <span className="text-6xl font-light tabular-nums tracking-tighter">
                    {daily_cost_pln}
                </span>
                <span className="text-sm text-neutral-500 dark:text-neutral-400">zł / day</span>
            </p>
        </article>
    )
}