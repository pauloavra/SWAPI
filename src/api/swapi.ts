import type {
  SwapiListResponse,
  SwapiResource,
  SwapiResourceMap,
} from '../types/swapi';

const BASE_URL = 'https://swapi.dev/api';

export async function fetchSwapiResource<R extends SwapiResource>(
  resource: R,
  page: number,
  search: string,
): Promise<SwapiListResponse<SwapiResourceMap[R]>> {
  const params = new URLSearchParams();

  params.set('page', String(page));

  if (search.trim()) {
    params.set('search', search.trim());
  }

  const response = await fetch(`${BASE_URL}/${resource}/?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`Erro ao obter ${resource}`);
  }

  return response.json();
}
