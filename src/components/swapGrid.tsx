import type { SwapiItem } from '../types/swapi';

import { mapSwapiItemsToCards } from '../lib/swapi-mappers';

export function SwapiGrid({ data }: { data: { results: SwapiItem[] } }) {
  const cards = data ? mapSwapiItemsToCards(data.results) : [];

  return cards.map((item) => (
    <div
      key={item.id}
      className="group relative border-r border-b border-gray-200 p-4 sm:p-6"
    >
      <div className="flex aspect-square items-center justify-center rounded-lg bg-gray-100 group-hover:opacity-75">
        <span className="text-sm font-medium text-gray-400">{item.kind}</span>
      </div>

      <div className="pt-10 pb-4 text-center">
        <h3 className="text-sm font-medium text-gray-900">{item.title}</h3>

        <div className="mt-3 flex flex-col items-center">
          <p className="text-sm text-gray-500">{item.subtitle1}</p>
          <p className="mt-1 text-sm text-gray-500">{item.subtitle2}</p>
        </div>

        <p className="mt-4 text-base font-medium text-gray-900">
          {item.footer}
        </p>
      </div>
    </div>
  ));
}
