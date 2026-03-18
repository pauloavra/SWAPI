import { atom } from 'jotai';

export type SwapiResource = 'people' | 'films' | 'species';

export const resourceAtom = atom<SwapiResource>('people');
export const pageAtom = atom(1);

export const searchInputAtom = atom('');
export const searchAtom = atom('');

export const setResourceAtom = atom(
  null,
  (_get, set, nextResource: SwapiResource) => {
    set(resourceAtom, nextResource);
    set(pageAtom, 1);
  },
);

export const setSearchAtom = atom(null, (_get, set, nextSearch: string) => {
  set(searchAtom, nextSearch);
  set(pageAtom, 1);
});
