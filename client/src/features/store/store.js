
import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../cart/cartSlice";
import ordersReducer from "../orders/ordersSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    orders: ordersReducer,
  },
});

// Save cart data
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "shopSphereCart",
    JSON.stringify(state.cart.items)
  );
});
