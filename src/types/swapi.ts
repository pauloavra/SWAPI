export type SwapiBaseResource = {
  url: string;
  created: string;
  edited: string;
};

export type Person = SwapiBaseResource & {
  name: string;
  gender: string;
  birth_year: string;
  height: string;
  mass: string;
  hair_color: string;
  skin_color: string;
  eye_color: string;
  homeworld: string;
  films: string[];
  species: string[];
  vehicles: string[];
  starships: string[];
};

export type Film = SwapiBaseResource & {
  title: string;
  episode_id: number;
  opening_crawl: string;
  director: string;
  producer: string;
  release_date: string;
  characters: string[];
  planets: string[];
  starships: string[];
  vehicles: string[];
  species: string[];
};

export type Species = SwapiBaseResource & {
  name: string;
  classification: string;
  designation: string;
  average_height: string;
  skin_colors: string;
  hair_colors: string;
  eye_colors: string;
  average_lifespan: string;
  homeworld: string | null;
  language: string;
  people: string[];
  films: string[];
};

export type SwapiItem = Person | Film | Species;

export type SwapiResourceMap = {
  people: Person;
  films: Film;
  species: Species;
};

export type SwapiResource = keyof SwapiResourceMap;

export type SwapiListResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};
