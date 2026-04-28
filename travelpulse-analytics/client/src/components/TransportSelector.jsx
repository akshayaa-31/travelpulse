import React, { useState } from "react";

function TransportSelector({ options, onSelect }) {
  const [selected, setSelected] = useState("");

  return (
    <div>
      <h3>Select Transport</h3>

      <div style={styles.container}>
        {options.map(opt => (
          <div key={opt} 
            style={{
              ...styles.box,
              background: selected === opt ? "#00c6ff" : "#eee",
              color: selected === opt ? "#fff" : "#000"
            }}
            onClick={() => {
              setSelected(opt);
              onSelect(opt);
            }}
          >
            {opt}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TransportSelector;

const styles = {
  container: {
    display: "flex",
    gap: "10px"
  },
  box: {
    padding: "10px 20px",
    borderRadius: "20px",
    cursor: "pointer"
  }
};