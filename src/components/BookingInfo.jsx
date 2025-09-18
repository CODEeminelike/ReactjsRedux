import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { bookSeats } from "../Store/cinemaBookingSlice";

const BookingInfo = () => {
  const { selectedMovie, seats } = useSelector(
    (state) => state.cinemaBooking
  );
  const dispatch = useDispatch();

  const total = seats.reduce((sum, seat) => sum + seat.gia, 0);

  const handleBookSeats = () => {
    if (seats.length === 0) {
      alert("Vui lòng chọn ít nhất một ghế!");
      return;
    }

    dispatch(bookSeats());
    alert("Đặt vé thành công!");
  };

  return (
    <div
      className="booking-info"
      style={{
        marginTop: "30px",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h3 style={{ marginTop: 0 }}>Thông tin đặt vé</h3>
      <p>
        Phim: <strong>{selectedMovie.name}</strong>
      </p>
      <p>
        Giá vé:{" "}
        <strong>
          {selectedMovie.price.toLocaleString("vi-VN")} VNĐ
        </strong>
      </p>

      <div className="selected-seats">
        <h4>Ghế đã chọn:</h4>
        {seats.length === 0 ? (
          <p>Chưa có ghế nào được chọn</p>
        ) : (
          seats.map((seat) => (
            <div
              key={seat.soGhe}
              className="selected-seat"
              style={{
                display: "inline-block",
                padding: "5px 10px",
                margin: "5px",
                backgroundColor: "#e0f7fa",
                borderRadius: "5px",
              }}
            >
              {seat.hang}
              {seat.soGhe.replace(seat.hang, "")} -{" "}
              {seat.gia.toLocaleString("vi-VN")} VNĐ
            </div>
          ))
        )}
      </div>

      <div className="total" style={{ marginTop: "15px" }}>
        <h4>
          Tổng tiền:{" "}
          <strong style={{ color: "#e53935" }}>
            {total.toLocaleString("vi-VN")} VNĐ
          </strong>
        </h4>
      </div>

      <button
        className="book-btn"
        onClick={handleBookSeats}
        disabled={seats.length === 0}
        style={{
          padding: "10px 20px",
          backgroundColor: seats.length === 0 ? "#ccc" : "#4caf50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: seats.length === 0 ? "not-allowed" : "pointer",
          fontSize: "16px",
          marginTop: "10px",
        }}
      >
        Đặt vé
      </button>
    </div>
  );
};

export default BookingInfo;
