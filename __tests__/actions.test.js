import { addItem, editItem, deleteItem, toggleItem, setItems } from "../src/redux/actions";
import { ADD_ITEM, EDIT_ITEM, DELETE_ITEM, TOGGLE_ITEM, SET_ITEMS } from "../src/redux/actionTypes";

describe("action creators", () => {
  test("addItem creates an ADD_ITEM action", () => {
    const action = addItem("Milk", 2);
    expect(action.type).toBe(ADD_ITEM);
    expect(action.payload.name).toBe("Milk");
    expect(action.payload.quantity).toBe(2);
    expect(action.payload.purchased).toBe(false);
  });

  test("editItem creates an EDIT_ITEM action", () => {
    const action = editItem("1", "Bread", 3);
    expect(action.type).toBe(EDIT_ITEM);
    expect(action.payload).toEqual({ id: "1", name: "Bread", quantity: 3 });
  });

  test("deleteItem creates a DELETE_ITEM action", () => {
    expect(deleteItem("1")).toEqual({ type: DELETE_ITEM, payload: "1" });
  });

  test("toggleItem creates a TOGGLE_ITEM action", () => {
    expect(toggleItem("1")).toEqual({ type: TOGGLE_ITEM, payload: "1" });
  });

  test("setItems creates a SET_ITEMS action", () => {
    expect(setItems([])).toEqual({ type: SET_ITEMS, payload: [] });
  });
});