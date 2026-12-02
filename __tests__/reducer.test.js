import shoppingReducer from "../src/redux/reducer";
import { addItem, editItem, deleteItem, toggleItem, setItems } from "../src/redux/actions";

const milk = { id: "1", name: "Milk", quantity: 1, purchased: false };
const bread = { id: "2", name: "Bread", quantity: 2, purchased: false };

describe("shoppingReducer", () => {
  test("returns the initial state", () => {
    expect(shoppingReducer(undefined, { type: "UNKNOWN" })).toEqual({ items: [] });
  });

  test("adds an item", () => {
    const state = shoppingReducer({ items: [] }, addItem("Eggs", 12));
    expect(state.items.length).toBe(1);
    expect(state.items[0].name).toBe("Eggs");
  });

  test("edits an item", () => {
    const state = shoppingReducer({ items: [milk, bread] }, editItem("1", "Oat Milk", 4));
    expect(state.items[0].name).toBe("Oat Milk");
    expect(state.items[0].quantity).toBe(4);
    expect(state.items[1]).toEqual(bread);
  });

  test("deletes an item", () => {
    const state = shoppingReducer({ items: [milk, bread] }, deleteItem("1"));
    expect(state.items).toEqual([bread]);
  });

  test("toggles purchased", () => {
    const state = shoppingReducer({ items: [milk] }, toggleItem("1"));
    expect(state.items[0].purchased).toBe(true);
  });

  test("sets the items", () => {
    const state = shoppingReducer({ items: [] }, setItems([milk, bread]));
    expect(state.items.length).toBe(2);
  });
});