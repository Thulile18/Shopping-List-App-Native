import { ADD_ITEM, EDIT_ITEM, DELETE_ITEM, TOGGLE_ITEM, SET_ITEMS } from "./actionTypes";
import { Item, ShoppingState } from "../types/items";
import { ShoppingAction } from "../types/actions";

const initialState: ShoppingState = {
  items: [],
};

function shoppingReducer(
  state: ShoppingState = initialState,
  action: ShoppingAction
): ShoppingState {
  switch (action.type) {
    case ADD_ITEM:
      return { items: [...state.items, action.payload] };

    case EDIT_ITEM:
      return {
        items: state.items.map(function (item: Item) {
          if (item.id === action.payload.id) {
            return {
              ...item,
              name: action.payload.name,
              quantity: action.payload.quantity,
            };
          }
          return item;
        }),
      };

    case DELETE_ITEM:
      return {
        items: state.items.filter(function (item: Item) {
          return item.id !== action.payload;
        }),
      };

    case TOGGLE_ITEM:
      return {
        items: state.items.map(function (item: Item) {
          if (item.id === action.payload) {
            return { ...item, purchased: !item.purchased };
          }
          return item;
        }),
      };

    case SET_ITEMS:
      return { items: action.payload };

    default:
      return state;
  }
}

export default shoppingReducer;