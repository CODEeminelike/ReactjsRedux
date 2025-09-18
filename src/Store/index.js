import { configureStore } from "@reduxjs/toolkit";
import cinemaBookingReducer from "./cinemaBookingSlice";

export const store = configureStore({
  reducer: {
    cinemaBooking: cinemaBookingReducer, //đặt cùng tên cho đỡ
  },
});
