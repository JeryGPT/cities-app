import CityExplorer from "@/components/CityExplorer";
import citiesData from "@/data/cities.json";
import { City, Cities } from "@/data/types/cities";

export default function Page() {
    return (
        <main className="mx-auto w-full max-w-5xl px-6 py-12">
            <CityExplorer cities={citiesData as Cities} />
        </main>
    )
}