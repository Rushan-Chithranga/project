import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../Component/user/AuthContext";
import "./weather.css"; // ⬅ link to the CSS

const WeatherDashboard = () => {
  const { userId } = useAuth();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [source, setSource] = useState("live");

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!userId) throw new Error("User not authenticated");

        const response = await axios.get(`http://localhost:5000/api/weather/${userId}`);
        if (!response.data?.weather) throw new Error("Invalid weather data format");

        setWeather(response.data.weather);
        setSource(response.data.source);
        setLastUpdated(new Date());
      } catch (err) {
        console.error("Weather fetch error:", err);
        setError(err.response?.data?.message || err.message || "Failed to fetch weather data");
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 600000); // refresh every 10 minutes
    return () => clearInterval(interval);
  }, [userId]);

  if (loading) return <div className="weather-card">Loading weather...</div>;
  if (error) return (
    <div className="weather-card error">
      <p>{error}</p>
      <button onClick={() => window.location.reload()}>Retry</button>
    </div>
  );
  if (!weather) return <div className="weather-card">No weather data available</div>;

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{weather.city || "Farm"} Weather</h2>
        <span className={`badge ${source === "cache" ? "cache" : "live"}`}>
          {source}
        </span>
      </div>
      <div className="weather-content">
        <img
          src={weather.icon}
          alt={weather.condition}
          className="weather-icon"
          onError={(e) => {
            e.target.src = "https://openweathermap.org/img/wn/01d@2x.png";
          }}
        />
        <div className="weather-details">
          <p className="temp">{weather.temperature}</p>
          <p className="desc">{weather.condition}</p>
          <p className="wind">Wind: {weather.windSpeed}</p>
        </div>
      </div>
      <div className="weather-footer">
        <p>Last updated: {lastUpdated.toLocaleTimeString()}</p>
      </div>
    </div>
  );
};

export default WeatherDashboard;
