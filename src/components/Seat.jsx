import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectSeat } from "../Store/cinemaBookingSlice";

const Seat = ({ seat, row }) => {
  const dispatch = useDispatch();
  const { seats } = useSelector((state) => state.cinemaBooking);

  const isSelected = seats.some((item) => item.soGhe === seat.soGhe);

  const handleSelectSeat = () => {
    if (!seat.daDat && seat.gia > 0) {
      dispatch(selectSeat({ ...seat, hang: row }));
    }
  };

  const getSeatClass = () => {
    if (seat.daDat) return "seat booked";
    if (seat.gia === 0) return "seat vip";
    if (isSelected) return "seat selected";
    return "seat available";
  };

  return (
    <div
      className={getSeatClass()}
      onClick={handleSelectSeat}
      style={{
        width: "30px",
        height: "30px",
        margin: "5px",
        display: "inline-flex",
        justifyContent: "center",
        alignItems: "center",
        cursor:
          seat.daDat || seat.gia === 0 ? "not-allowed" : "pointer",
        borderRadius: "5px",
        fontWeight: "bold",
        fontSize: "12px",
      }}
    >
      {seat.soGhe.replace(row, "")}
    </div>
  );
};

export default Seat;
