export type Continent =
  | "Europa"
  | "Azja"
  | "Afryka"
  | "Ameryka Północna"
  | "Ameryka Południowa"
  | "Australia i Oceania";

export interface City {
  id: number;
  name: string;
  slug: string;
  country: string;
  continent: Continent;
  daily_cost_pln: number;
  description: string;
}

export type Cities = City[];
