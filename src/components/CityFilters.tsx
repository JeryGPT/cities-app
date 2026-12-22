export type SortOption = "default" | "cost-asc" | "cost-desc" | "name";

type Props = {
    query: string;
    onQueryChange: (value: string) => void;
    continent: string;
    continents: string[];
    onContinentChange: (value: string) => void;
    sort: SortOption;
    onSortChange: (value: SortOption) => void;
}

const field = "border-b border-neutral-300 bg-transparent py-2 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:focus:border-neutral-100";

export default function CityFilters(props: Props) {
    return (
        <div className="mb-12 flex flex-wrap gap-6">
            <input
                type="search"
                placeholder="Szukaj miasta"
                aria-label="Szukaj miasta"
                className={`${field} w-full max-w-sm`}
                value={props.query}
                onChange={e => props.onQueryChange(e.target.value)}
            />
            <select
                aria-label="Kontynent"
                className={field}
                value={props.continent}
                onChange={e => props.onContinentChange(e.target.value)}
            >
                <option value="all">Wszystkie kontynenty</option>
                {props.continents.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
                aria-label="Sortowanie"
                className={field}
                value={props.sort}
                onChange={e => props.onSortChange(e.target.value as SortOption)}
            >
                <option value="default">Domyślnie</option>
                <option value="cost-asc">Koszt: od najniższego</option>
                <option value="cost-desc">Koszt: od najwyższego</option>
                <option value="name">Nazwa: A–Z</option>
            </select>
        </div>
    )
}