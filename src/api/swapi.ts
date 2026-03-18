import type {
  SwapiListResponse,
  SwapiResource,
  SwapiResourceMap,
} from '../types/swapi';

const BASE_URL = 'https://swapi.dev/api';

export async function fetchSwapiResource<R extends SwapiResource>(
  resource: R,
  page: number,
): Promise<SwapiListResponse<SwapiResourceMap[R]>> {
  const response = await fetch(`${BASE_URL}/${resource}/?page=${page}`);

  if (!response.ok) {
    throw new Error(`Erro ao obter ${resource}`);
  }

  return response.json();
}
