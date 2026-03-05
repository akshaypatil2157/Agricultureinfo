import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CitySelect() {
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      navigate(`/weather/${city}`); // 👈 lowercase
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h2>Select Region / City 🌍</h2>

      <form onSubmit={handleSubmit}>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
        />
        <br /><br />
        <button id="my" type="submit">Show Weather</button>
      </form>
    </div>
  );
}
