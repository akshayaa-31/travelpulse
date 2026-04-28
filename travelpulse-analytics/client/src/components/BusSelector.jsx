import React, { useState } from "react";

function BusSelector({ buses, onSelect }) {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h3>Select Bus</h3>

      {buses.map(bus => (
        <div key={bus.id} style={{
          ...styles.card,
          border: selected === bus.id ? "2px solid #00c6ff" : "1px solid #ccc"
        }}
        onClick={() => {
          setSelected(bus.id);
          onSelect(bus);
        }}>
          <h4>{bus.name}</h4>
          <p>Seats: {bus.seats}</p>
          <p>Type: {bus.type}</p>
        </div>
      ))}
    </div>
  );
}

export default BusSelector;

const styles = {
  card: {
    padding: "10px",
    margin: "10px 0",
    borderRadius: "10px",
    cursor: "pointer"
  }
};