import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "../leafletIcon";
import "./weather.css";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const navigate = useNavigate();

  const getWeather = async () => {
    try {
      const res = await API.get(`/api/weather?city=${city}`);
      setWeather(res.data);
    } catch {
      alert("City not found");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="weather-layout">
      <div className="weather-left">
        <h2>Weather App</h2>

        <input
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Get Weather</button>

        {weather && (
          <div className="weather-card">
            <p><b>City:</b> {weather.city}</p>
            <p><b>Temperature:</b> {weather.temperature} °C</p>
            <p><b>Humidity:</b> {weather.humidity}</p>
            <p><b>Condition:</b> {weather.condition}</p>
          </div>
        )}

        <button className="logout" onClick={logout}>Logout</button>
      </div>

      <div className="weather-right">
        {weather && (
          <MapContainer
            center={[weather.lat, weather.lon]}
            zoom={10}
            className="map"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <Marker position={[weather.lat, weather.lon]}>
              <Popup>
                <b>{weather.city}</b><br />
                {weather.condition}<br />
                {weather.temperature} °C
              </Popup>
            </Marker>
          </MapContainer>
        )}
      </div>
    </div>
  );
}

export default Weather;
