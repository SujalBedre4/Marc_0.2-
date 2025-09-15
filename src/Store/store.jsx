import { configureStore, combineReducers } from "@reduxjs/toolkit";

// Import your slice reducers here
// Example:
import {
  productsReducer,
  productDetailsReducer,
} from "./Reducer/Products/ProductReducer";
// import userReducer from "../Components/Navbar/Login/SecondLogin/userSlice";
// import cartReducer from "../Components/Products/Cards/cartSlice";

// Combine all reducers for the project
const rootReducer = combineReducers({
  productList: productsReducer,
  productDetails: productDetailsReducer,
  // user: userReducer,
  // cart: cartReducer,
  // Add additional reducers as needed for your project
});

const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== "production",
});

export default store;
