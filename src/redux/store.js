import { applyMiddleware, combineReducers, createStore } from "redux";
import { thunk } from "redux-thunk";
import watchlistReducer from "./reducers/watchListReducer";
const rootReducer = combineReducers({
  watchlist: watchlistReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
