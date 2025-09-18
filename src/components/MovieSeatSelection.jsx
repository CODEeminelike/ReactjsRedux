import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setCinemaData } from "../Store/cinemaBookingSlice"; // viết hoa sai rrr
import SeatRow from "./SeatRow";
import BookingInfo from "./BookingInfo";
import data from "../data/data.json";

const MovieSeatSelection = () => {
  const { cinemaData } = useSelector((state) => state.cinemaBooking);
  const dispatch = useDispatch();

  useEffect(() => {
    // Load dữ liệu từ data.json vào store
    dispatch(setCinemaData(data));
  }, [dispatch]);

  return (
    <div
      className="movie-seat-selection"
      style={{
        padding: "20px",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <h2>ĐẶT VÉ XEM PHIM</h2>

      <div
        className="screen"
        style={{
          textAlign: "center",
          padding: "10px",
          backgroundColor: "#333",
          color: "white",
          borderRadius: "5px",
          marginBottom: "30px",
          fontSize: "18px",
          fontWeight: "bold",
        }}
      >
        MÀN HÌNH
      </div>

      <div
        className="seats-container"
        style={{ marginBottom: "30px" }}
      >
        {cinemaData.map((rowData) => (
          <SeatRow key={rowData.hang} rowData={rowData} />
        ))}
      </div>

      <div
        className="legend"
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "20px",
          gap: "20px",
        }}
      >
        <div
          className="legend-item"
          style={{ display: "flex", alignItems: "center" }}
        >
          <div
            className="seat available"
            style={{
              width: "20px",
              height: "20px",
              backgroundColor: "#4caf50",
              marginRight: "5px",
              borderRadius: "3px",
            }}
          ></div>
          <span>Ghế trống</span>
        </div>
        <div
          className="legend-item"
          style={{ display: "flex", alignItems: "center" }}
        >
          <div
            className="seat selected"
            style={{
              width: "20px",
              height: "20px",
              backgroundColor: "#2196f3",
              marginRight: "5px",
              borderRadius: "3px",
            }}
          ></div>
          <span>Đang chọn</span>
        </div>
        <div
          className="legend-item"
          style={{ display: "flex", alignItems: "center" }}
        >
          <div
            className="seat booked"
            style={{
              width: "20px",
              height: "20px",
              backgroundColor: "#f44336",
              marginRight: "5px",
              borderRadius: "3px",
            }}
          ></div>
          <span>Đã đặt</span>
        </div>
        <div
          className="legend-item"
          style={{ display: "flex", alignItems: "center" }}
        >
          <div
            className="seat vip"
            style={{
              width: "20px",
              height: "20px",
              backgroundColor: "#ff9800",
              marginRight: "5px",
              borderRadius: "3px",
            }}
          ></div>
          <span>VIP</span>
        </div>
      </div>

      <BookingInfo />
    </div>
  );
};

export default MovieSeatSelection;
