import type { SwapiCardItem } from '../types/swapi-card';
import type { SwapiItem } from '../types/swapi';
import {
  getFooter,
  getItemKind,
  getSubtitle1,
  getSubtitle2,
  getTitle,
} from './swapi-helpers';

export function mapSwapiItemToCard(item: SwapiItem): SwapiCardItem {
  return {
    id: item.url,
    kind: getItemKind(item),
    title: getTitle(item),
    subtitle1: getSubtitle1(item),
    subtitle2: getSubtitle2(item),
    footer: getFooter(item),
  };
}

export function mapSwapiItemsToCards(items: SwapiItem[]): SwapiCardItem[] {
  return items.map(mapSwapiItemToCard);
}
