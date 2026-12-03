import { filterItems } from "../src/utils/search";
import { Item } from "../src/types/items";

const milk: Item = { id: "1", name: "Milk", quantity: 1, purchased: false };
const bread: Item = { id: "2", name: "Brown Bread", quantity: 2, purchased: false };
const rice: Item = { id: "3", name: "Rice", quantity: 1, purchased: true };

const allItems: Item[] = [milk, bread, rice];

describe("filterItems", () => {
  test("returns all items when the search is empty", () => {
    expect(filterItems(allItems, "")).toEqual(allItems);
  });

  test("returns all items when the search is only spaces", () => {
    expect(filterItems(allItems, "   ")).toEqual(allItems);
  });

  test("finds an item by part of its name", () => {
    expect(filterItems(allItems, "bre")).toEqual([bread]);
  });

  test("ignores capital letters", () => {
    expect(filterItems(allItems, "MILK")).toEqual([milk]);
  });

  test("ignores spaces around the search", () => {
    expect(filterItems(allItems, "  rice ")).toEqual([rice]);
  });

  test("returns an empty list when nothing matches", () => {
    expect(filterItems(allItems, "cheese")).toEqual([]);
  });
});
