import React from "react";
import { useNavigate } from "react-router-dom";

export default function FarmerDashboard() {
  const navigate = useNavigate();

  const name = "Pune";

  return (
    <div style={styles.container}>
      <h1>Farmer Dashboard</h1>

      <div style={styles.buttonContainer}>
        <button style={styles.btn} onClick={() => navigate("/farmer-data")}>
          Farmer Data
        </button>

        <button style={styles.btn} onClick={() => navigate(`/Weather/${name}`)}>
          Weather
        </button>

        <button style={styles.btn} onClick={() => navigate("/crop-data")}>
          Crop Data
        </button>

        <button style={styles.btn} onClick={() => navigate(`/pesticides/${name}`)}>
          Pesticides
        </button>
        
        <button style={styles.btn} onClick={() => navigate("/CityData")}>
          City Data
        </button>
      </div>
    </div>
  );
}

// Simple styling (you can use CSS instead)
const styles = {
  container: {
    textAlign :"left",
    padding: "40px",
    minHeight: "100vh",

    // 🔥 ADD YOUR BACKGROUND IMAGE HERE
    backgroundImage: "url('/Loginimg.png')", // change path if needed
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "left",
    gap: "5px",
    marginTop: "30px",
  },
  btn: {
    padding: "12px 25px",
    backgroundColor: "nevy blue",
    color: "black",
    border: "dark",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
};
