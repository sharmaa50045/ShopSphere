import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API_URL from "../../services/api";

// ==============================
// INITIAL STATE
// ==============================

const initialState = {
  orders: JSON.parse(localStorage.getItem("shopSphereOrders")) || [],
  loading: false,
  error: null,
};

// ==============================
// UPDATE ORDER STATUS API
// ==============================

export const updateOrderStatusAsync = createAsyncThunk(
  "orders/updateOrderStatusAsync",
  async ({ orderId, status }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("adminToken");

      const response = await fetch(
        `${API_URL}/api/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            orderStatus: status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(
          data.message || "Failed to update order status"
        );
      }

      return {
        orderId,
        status: data.order.orderStatus,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ==============================
// SLICE
// ==============================

const ordersSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    // Add new order
    addOrder: (state, action) => {
      state.orders.unshift(action.payload);

      localStorage.setItem(
        "shopSphereOrders",
        JSON.stringify(state.orders)
      );
    },

    // Local status update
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

  // ==============================
  // API RESPONSE HANDLING
  // ==============================

  extraReducers: (builder) => {
    builder
      .addCase(updateOrderStatusAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updateOrderStatusAsync.fulfilled, (state, action) => {
        state.loading = false;

        const { orderId, status } = action.payload;

        const order = state.orders.find(
          (order) =>
            order.id === orderId ||
            order._id === orderId
        );

        if (order) {
          order.status = status;
          order.orderStatus = status;
        }

        localStorage.setItem(
          "shopSphereOrders",
          JSON.stringify(state.orders)
        );
      })

      .addCase(updateOrderStatusAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

// ==============================
// EXPORTS
// ==============================

export const {
  addOrder,
  updateOrderStatus,
  cancelOrder,
} = ordersSlice.actions;

export default ordersSlice.reducer;