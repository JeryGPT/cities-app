import CityCard from "@/components/CityCard";
import { City } from "@/data/types/cities";

export default function CityList({ cities }: { cities: City[] }) {
    if (cities.length === 0) {
        return <p>Brak miast spełniających kryteria.</p>
    }

    return (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map(city => <CityCard key={city.id} {...city} />)}
        </div>
    )
}