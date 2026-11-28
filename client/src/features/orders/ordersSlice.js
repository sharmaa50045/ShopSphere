
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orders: JSON.parse(localStorage.getItem("shopSphereOrders")) || [],
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    // Create a new order
    addOrder: (state, action) => {
      state.orders.unshift(action.payload);

      localStorage.setItem(
        "shopSphereOrders",
        JSON.stringify(state.orders)
      );
    },

    // Update order status
    updateOrderStatus: (state, action) => {
      const { orderId, status } = action.payload;

      const order = state.orders.find(
        (order) => order.id === orderId
      );

      if (order) {
        order.status = status;

        localStorage.setItem(
          "shopSphereOrders",
          JSON.stringify(state.orders)
        );
      }
    },

    // Cancel order
    cancelOrder: (state, action) => {
      const order = state.orders.find(
        (order) => order.id === action.payload
      );

      if (order && order.status === "Pending") {
        order.status = "Cancelled";

        localStorage.setItem(
          "shopSphereOrders",
          JSON.stringify(state.orders)
        );
      }
    },
  },
});

export const {
  addOrder,
  updateOrderStatus,
  cancelOrder,
} = ordersSlice.actions;

export default ordersSlice.reducer;
