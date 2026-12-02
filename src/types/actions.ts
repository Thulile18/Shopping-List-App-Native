import { ADD_ITEM, EDIT_ITEM, DELETE_ITEM, TOGGLE_ITEM, SET_ITEMS } from "../redux/actionTypes";
import { Item } from "./items";

export type AddItemAction = {
  type: typeof ADD_ITEM;
  payload: Item;
};

export type EditItemAction = {
  type: typeof EDIT_ITEM;
  payload: { id: string; name: string; quantity: number };
};

export type DeleteItemAction = {
  type: typeof DELETE_ITEM;
  payload: string;
};

export type ToggleItemAction = {
  type: typeof TOGGLE_ITEM;
  payload: string;
};

export type SetItemsAction = {
  type: typeof SET_ITEMS;
  payload: Item[];
};

export type ShoppingAction =
  | AddItemAction
  | EditItemAction
  | DeleteItemAction
  | ToggleItemAction
  | SetItemsAction;