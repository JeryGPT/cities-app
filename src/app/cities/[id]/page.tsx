import { notFound } from "next/navigation";
import citiesData from "@/data/cities.json";

export default async function CityPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const city = citiesData.find(c => c.slug === id || String(c.id) === id);

    if (!city) notFound();

    return (
        <div>
            <h1 className="text-3xl font-bold">{city.name}</h1>
            <p className="text-lg text-neutral-500 dark:text-neutral-400">{city.country}, {city.continent}</p>
            <p className="mt-4 text-neutral-900 dark:text-neutral-100">{city.description}</p>
            <p className="mt-4 text-lg font-semibold">{city.daily_cost_pln.toFixed(2)} zł / dzień</p>
        </div>
    )
}