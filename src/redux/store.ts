import { legacy_createStore as createStore } from "redux";
import shoppingReducer from "./reducer";

const store = createStore(shoppingReducer);

export default store;