import { ADD_ITEM, EDIT_ITEM, DELETE_ITEM, TOGGLE_ITEM, SET_ITEMS } from "./actionTypes";

export function addItem(name, quantity) {
  return {
    type: ADD_ITEM,
    payload: {
      id: Date.now().toString(),
      name: name,
      quantity: quantity,
      purchased: false,
    },
  };
}

export function editItem(id, name, quantity) {
  return {
    type: EDIT_ITEM,
    payload: { id: id, name: name, quantity: quantity },
  };
}

export function deleteItem(id) {
  return { type: DELETE_ITEM, payload: id };
}

export function toggleItem(id) {
  return { type: TOGGLE_ITEM, payload: id };
}

export function setItems(items) {
  return { type: SET_ITEMS, payload: items };
}