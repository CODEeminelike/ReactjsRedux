import React from "react";
import Seat from "./Seat";

const SeatRow = ({ rowData }) => {
  return (
    <div
      className="seat-row"
      style={{
        display: "flex",
        alignItems: "center",
        marginBottom: "10px",
      }}
    >
      <div
        className="row-label"
        style={{
          width: "30px",
          fontWeight: "bold",
          marginRight: "10px",
          textAlign: "center",
        }}
      >
        {rowData.hang}
      </div>
      {rowData.danhSachGhe.map((seat) => (
        <Seat key={seat.soGhe} seat={seat} row={rowData.hang} />
      ))}
    </div>
  );
};

export default SeatRow;
