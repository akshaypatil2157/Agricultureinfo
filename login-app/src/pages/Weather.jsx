import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./Weather.css";
export default function Weather() {
  const { name } = useParams();
  const [city, setCity] = useState(name || "");
  const [searchInput, setSearchInput] = useState("");

  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const API_KEY = "5c7240e1dc3958b16a1ca98c4b8b55e5";

  const fetchWeather = async (cityToFetch) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityToFetch}&units=metric&appid=${API_KEY}`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        setError(data.message);
      } else {
        setWeather(data);
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (city) {
      fetchWeather(city);
    }
  }, [city]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setCity(searchInput);
      setSearchInput("");
    }
  };

  if (loading) return <h3>Loading weather for {city}...</h3>;
  if (error) return <h3>Error: {error}</h3>;

  return (
    
    <div className="weather-container">
  
      <h2>Search Weather 🔍</h2>
      <form onSubmit={handleSearch} style={{ marginBottom: "30px" }}>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Enter city name"
          style={{ padding: "8px", fontSize: "16px", width: "200px" }}
        />
        <button type="submit" style={{ padding: "8px 16px", marginLeft: "10px" }}>
          Search
        </button>
      </form>

      <h2>{weather.name}, {weather.sys.country}</h2>
      <h1>{Math.round(weather.main.temp)}°C</h1>
      <p>{weather.weather[0].description}</p>

      <p>💧 Humidity: <b>{weather.main.humidity}%</b></p>
      <p>🌬️ Wind: <b>{weather.wind.speed} m/s</b></p>
      <p>Feels Like: <b>{weather.main.feels_like}°C</b></p>
    </div>
  );
}



