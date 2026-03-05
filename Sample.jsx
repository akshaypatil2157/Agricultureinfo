import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";


export default function Weather() {
  // 1. Retrieve the dynamic 'name' parameter from the URL. 
  // This will be "Akshay" or any city name you pass in the future.
  const { name } = useParams(); 
  const city = name; // Use 'name' as the city for the API call
  
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // NOTE: Using the API key provided in your original TempData component.
  const API_KEY = "5c7240e1dc3958b16a1ca98c4b8b55e5";

  const fetchWeather = async (cityToFetch) => {
    if (!cityToFetch) {
      setError("City name is missing.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        // 2. Use the dynamic city name in the API URL
        `https://api.openweathermap.org/data/2.5/weather?q=${cityToFetch}&units=metric&appid=${API_KEY}`
      );

      const data = await res.json();

      if (data.cod !== 200) {
        // Handle API error messages (e.g., "city not found")
        setError(`Error: ${data.message || "City not found."}`);
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Error fetching weather data. Check network connection.");
    } finally {
      setLoading(false);
    }
  };

  // 3. useEffect runs the fetch function once when the component mounts, 
  // and again if the 'city' parameter from the URL changes.
  useEffect(() => {
    fetchWeather(city); 
  }, [city]); // Dependency array: Re-run effect if 'city' changes

  // --- Rendering Logic (Reusing the improved styles) ---

  if (loading) {
    return (
      <div style={styles.container}>
        <p style={{ fontSize: '18px', color: '#3498db' }}>Loading weather for {city}...</p>
      </div>
    );
  }

  if (error) {
    return (
      
      <div style={styles.container}>
        <h2 style={{ color: '#e74c3c' }}>Weather Error</h2>
        <p style={{ color: '#e74c3c', fontWeight: 'bold' }}>{error}</p>
        <p>You can try navigating to a valid city like `/weather/London`.</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>🌤️ Live Weather</h2>

      {weather && (
        <div style={styles.card}>
          <h3 style={styles.cityHeader}>{weather.name}, {weather.sys.country}</h3>
          
          <div style={styles.tempDisplay}>
            {Math.round(weather.main.temp)}<span style={styles.degree}>°C</span>
          </div>
          
          <p style={styles.weatherDescription}>
            {weather.weather[0].description.toUpperCase()}
          </p>

          <div style={styles.detailsGrid}>
            <p>💧 Humidity: **{weather.main.humidity}%**</p>
            <p>🌬️ Wind: **{weather.wind.speed} m/s**</p>
            <p>Feels Like: **{weather.main.feels_like} °C**</p>
            <p>Max/Min: **{weather.main.temp_max}° / {weather.main.temp_min}°**</p>
          </div>
        </div>
      )}
    </div>
  );
}


// Styles (reusing the enhanced styles from the previous turn)
const styles = {
  container: {
    textAlign: "center",
    padding: "30px",
    fontFamily: "Roboto, Arial, sans-serif",
    maxWidth: "450px",
    margin: "50px auto",
    backgroundColor: "#ffffff",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
    border: "1px solid #e0e0e0",
  },
  card: {
    marginTop: "30px",
    padding: "25px",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #f7f9fc 0%, #eef1f6 100%)",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.05)",
    textAlign: "center",
  },
  cityHeader: {
    fontSize: "24px",
    color: "#2c3e50",
    marginBottom: "10px",
  },
  tempDisplay: {
    fontSize: "72px",
    fontWeight: "700",
    color: "#3498db",
    lineHeight: "1",
    margin: "15px 0",
  },
  degree: {
    fontSize: "36px",
    verticalAlign: "top",
    marginLeft: "5px",
  },
  weatherDescription: {
    fontSize: "18px",
    color: "#7f8c8d",
    marginBottom: "20px",
  },
  detailsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    textAlign: "left",
    fontSize: "14px",
    color: "#34495e",
  }
};