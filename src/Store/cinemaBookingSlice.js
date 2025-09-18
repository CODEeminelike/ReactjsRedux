import { createSlice } from "@reduxjs/toolkit";
import data from "../data/data.json";
const initialState = {
  selectedMovie: {
    name: "Avenger: Endgame",
    price: 75000,
  },
  seats: [],
  bookedSeats: [],
  cinemaData: data,
};

const cinemaBookingSlice = createSlice({
  name: "cinemaBooking",
  initialState,
  reducers: {
    setCinemaData: (state, action) => {
      state.cinemaData = action.payload;
    },
    selectSeat: (state, action) => {
      const seat = action.payload;
      const index = state.seats.findIndex(
        (item) => item.soGhe === seat.soGhe
      );

      if (index === -1) {
        state.seats.push(seat);
      } else {
        state.seats.splice(index, 1);
      }
    },
    bookSeats: (state) => {
      // Cập nhật trạng thái ghế đã đặt
      const updatedData = state.cinemaData.map((row) => {
        const updatedSeats = row.danhSachGhe.map((seat) => {
          const isBooked = state.seats.some(
            (s) => s.soGhe === seat.soGhe
          );
          if (isBooked) {
            return { ...seat, daDat: true };
          }
          return seat;
        });
        return { ...row, danhSachGhe: updatedSeats };
      });

      state.cinemaData = updatedData;
      state.bookedSeats = [...state.bookedSeats, ...state.seats];
      state.seats = [];
    },
  },
});

export const { setCinemaData, selectSeat, bookSeats } =
  cinemaBookingSlice.actions;
export default cinemaBookingSlice.reducer;
