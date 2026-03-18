import type { Film, Person, Species, SwapiItem } from '../types/swapi';

export function isFilm(item: SwapiItem): item is Film {
  return 'title' in item;
}

export function isPerson(item: SwapiItem): item is Person {
  return 'birth_year' in item;
}

export function isSpecies(item: SwapiItem): item is Species {
  return 'classification' in item;
}

export function getItemKind(item: SwapiItem) {
  if (isFilm(item)) return 'Film';
  if (isPerson(item)) return 'Person';
  return 'Species';
}

export function getTitle(item: SwapiItem) {
  return isFilm(item) ? item.title : item.name;
}

export function getSubtitle1(item: SwapiItem) {
  if (isFilm(item)) return `Director: ${item.director}`;
  if (isPerson(item)) return `Gender: ${item.gender}`;
  return `Classification: ${item.classification}`;
}

export function getSubtitle2(item: SwapiItem) {
  if (isFilm(item)) return `Release date: ${item.release_date}`;
  if (isPerson(item)) return `Birth year: ${item.birth_year}`;
  return `Language: ${item.language}`;
}

export function getFooter(item: SwapiItem) {
  if (isFilm(item)) return `Episode ${item.episode_id}`;
  if (isPerson(item)) return `Height: ${item.height}`;
  return `Lifespan: ${item.average_lifespan}`;
}
