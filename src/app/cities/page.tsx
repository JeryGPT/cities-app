"use client"
import CityCard from "@/components/CityCard";
import citiesData from "@/data/cities.json";
import { Continent } from "@/data/types/cities";
import {useState, useEffect } from "react";

export default function Page() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredCities = citiesData.filter(city =>
        city.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

useEffect(() => {
    console.log("Search query:", searchQuery);
    console.log("Filtered cities:", filteredCities.length);
}, [searchQuery, filteredCities]);

    useEffect(() => {
        console.log("TESR")
    }, [])

    return (
        <main className="mx-auto max-w-5xl px-6 py-12 w-full">
            <input
                type="search"
                placeholder="Search cities"
                aria-label="Search cities"
                className="mb-12 w-full max-w-sm border-b border-neutral-300 bg-transparent py-2 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:focus:border-neutral-100"
                value={searchQuery}
                onChange={(e) => {console.log(e.target.value); setSearchQuery(e.target.value)}}
            />
            <input onChange={(e) => {console.log(e.target.value)}} />
            <div className="grid w-full grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {filteredCities.map(city => (
                    <CityCard
                        key={city.id}
                        name={city.name}
                        country={city.country}
                        daily_cost_pln={city.daily_cost_pln}
                        continent={city.continent as Continent}
                    />
                ))}
            </div>
        </main>
    )
}