"use client"

import { useState } from "react";
import CityFilters, { SortOption } from "@/components/CityFilters";
import CityList from "@/components/CityList";
import { City } from "@/data/types/cities";

export default function CityExplorer({ cities }: { cities: City[] }) {
    const [query, setQuery] = useState("");
    const [continent, setContinent] = useState("all");
    const [sort, setSort] = useState<SortOption>("default");
    const [likes, setLikes] = useState<{ [cityId: string]: boolean }>({});

    const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

    function toggleFavorite(id: number) {
        setFavoriteIds(prev =>
            prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
        );
    }

    const continents = [...new Set(cities.map(city => city.continent))];

    const visibleCities = cities
        .filter(city => continent === "all" || city.continent === continent)
        .filter(city => city.name.toLowerCase().includes(query.trim().toLowerCase()))
        .sort((a, b) => {
            if (sort === "cost-asc") return a.daily_cost_pln - b.daily_cost_pln;
            if (sort === "cost-desc") return b.daily_cost_pln - a.daily_cost_pln;
            if (sort === "name") return a.name.localeCompare(b.name, "pl");
            return 0;
        });

    

    return (
        <>
            <CityFilters
                query={query}
                onQueryChange={setQuery}
                continent={continent}
                continents={continents}
                onContinentChange={setContinent}
                sort={sort}
                onSortChange={setSort}
            />
            <p className="mb-6">Ulubione miasta: {favoriteIds.length}</p>
            <CityList
                cities={visibleCities}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
            />
        </>
    )
}