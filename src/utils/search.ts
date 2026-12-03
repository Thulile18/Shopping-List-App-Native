import { Item } from "../types/items";

export function filterItems(items: Item[], searchText: string): Item[] {
  const search = searchText.trim().toLowerCase();

  if (search === "") {
    return items;
  }

  return items.filter(function (item: Item) {
    return item.name.toLowerCase().includes(search);
  });
}
