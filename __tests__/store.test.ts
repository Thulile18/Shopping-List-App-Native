import { legacy_createStore as createStore } from "redux";
import shoppingReducer from "../src/redux/reducer";
import { addItem, editItem, deleteItem, toggleItem } from "../src/redux/actions";

describe("store integration", () => {
  test("add, edit, toggle and delete work together", () => {
    const store = createStore(shoppingReducer);

    store.dispatch(addItem("Rice", 1));
    expect(store.getState().items.length).toBe(1);

    const id = store.getState().items[0].id;

    store.dispatch(editItem(id, "Brown Rice", 2));
    expect(store.getState().items[0].name).toBe("Brown Rice");

    store.dispatch(toggleItem(id));
    expect(store.getState().items[0].purchased).toBe(true);

    store.dispatch(deleteItem(id));
    expect(store.getState().items.length).toBe(0);
  });
});