import React, { useState } from "react";

export default function PestData() {
  const pesticides = [
    "Neem Oil (Organic) - ₹350/L",
    "Urea Foliar Spray - ₹50/L",
    "NPK 19:19:19 Foliar - ₹120/L",
    "Copper Oxychloride Fungicide - ₹180/100g",
    "Trichoderma Bio-Pesticide - ₹90/100g"
  ];

  const priceValues = [350, 50, 120, 180, 90];

  const [selected, setSelected] = useState([]);
  const [prices, setPrices] = useState([]);
  const [showQR, setShowQR] = useState(false);

  const handleAdd = (index) => {
    setSelected([...selected, pesticides[index]]);
    setPrices([...prices, priceValues[index]]);
  };

  const calculateTotal = () => {
    return prices.reduce((a, b) => a + b, 0);
  };

  const handleSubmit = async () => {
    const finalList = selected.join(", ");
    const total = calculateTotal();

    // send to backend
    await fetch("http://localhost:5000/savePesticides", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pesticides: finalList,
        total
      })
    });

    alert("Data Saved Successfully!");
  };

  return (
     <div
      style={{
        backgroundImage: "url('/public/farmerdata.png')",
        backgroundSize: "cover",
        backgroundPosition: "center", 
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start"
      }}
    >
      
    <div style={{ padding: "20px" }}>
      <h2>Select Pesticides</h2>

      <select
        id="dropdown"
        style={{ padding: "10px", width: "300px", marginBottom: "10px" }}
      >
        {pesticides.map((p, i) => (
          <option key={i} value={i}>
            {p}
          </option>
        ))}
      </select>

      <br />
      <button
        onClick={() =>
          handleAdd(document.getElementById("dropdown").value)
        }
        style={{ padding: "10px", marginTop: "10px" }}
      >
        Add Pesticide
      </button>

      <h3>Selected Items:</h3>
      <ul>
        {selected.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>

      <button
        onClick={() => alert("Total Amount: ₹" + calculateTotal())}
        style={{ padding: "10px", marginRight: "10px" }}
      >
        Calculate Total
      </button>

      <button
        onClick={() => setShowQR(true)}
        style={{ padding: "10px", marginRight: "10px" }}
      >
        Pay
      </button>

      <button onClick={handleSubmit} style={{ padding: "10px" }}>
        Submit
      </button>

      {/* QR POPUP */}
      {showQR && (
        <div
          style={{
            position: "fixed",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)"
          }}
        >
          <div
            style={{
              background: "#fff",
              width: "350px",
              padding: "20px",
              margin: "80px auto",
              textAlign: "center"
            }}
          >
            <h3>Pay ₹{calculateTotal()}</h3>
            <img
              src="/public/Pay.jpeg"
              alt="QR Code"
              style={{ width: "250px", height: "250px" }}
            />
            <br />
            <button
              onClick={() => setShowQR(false)}
              style={{ marginTop: "20px", padding: "8px" }}
            >
              Close
            </button>
            
          </div>
        </div>
      )}
    </div>
    </div>
  );
}
