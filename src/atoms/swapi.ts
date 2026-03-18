import { atom } from 'jotai';

export type SwapiResource = 'people' | 'films' | 'species';

export const resourceAtom = atom<SwapiResource>('people');
export const pageAtom = atom(1);

export const setResourceAtom = atom(
  null,
  (_get, set, nextResource: SwapiResource) => {
    set(resourceAtom, nextResource);
    set(pageAtom, 1);
  },
);
