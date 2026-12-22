import CityCard from "@/components/CityCard";
import { City } from "@/data/types/cities";

type Props = {
    cities: City[];
    favoriteIds: number[];
    onToggleFavorite: (id: number) => void;
}

export default function CityList({ cities, favoriteIds, onToggleFavorite }: Props) {
    if (cities.length === 0) {
        return <p>Brak miast spełniających kryteria.</p>
    }

    return (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map(city => (
                <CityCard
                    key={city.id}
                    {...city}
                    isFavorite={favoriteIds.includes(city.id)}
                    onToggleFavorite={() => onToggleFavorite(city.id)}
                />
            ))}
        </div>
    )
}