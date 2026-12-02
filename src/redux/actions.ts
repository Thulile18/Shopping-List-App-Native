import { ADD_ITEM, EDIT_ITEM, DELETE_ITEM, TOGGLE_ITEM, SET_ITEMS } from "./actionTypes";
import { Item } from "../types/items";
import {
  AddItemAction,
  EditItemAction,
  DeleteItemAction,
  ToggleItemAction,
  SetItemsAction,
} from "../types/actions";

export function addItem(name: string, quantity: number): AddItemAction {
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

export function editItem(id: string, name: string, quantity: number): EditItemAction {
  return {
    type: EDIT_ITEM,
    payload: { id: id, name: name, quantity: quantity },
  };
}

export function deleteItem(id: string): DeleteItemAction {
  return { type: DELETE_ITEM, payload: id };
}

export function toggleItem(id: string): ToggleItemAction {
  return { type: TOGGLE_ITEM, payload: id };
}

export function setItems(items: Item[]): SetItemsAction {
  return { type: SET_ITEMS, payload: items };
}