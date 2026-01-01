import { useState } from "react";

export default function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "bdc9c22cd10c4b5e97f110136260101";

  async function getWeather() {
    if (!city.trim()) return;

    try {
      setError("");
      setData(null);

      const res = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city.trim()}`
      );

      const result = await res.json();

      if (result.error) {
        throw new Error(result.error.message);
      }

      setData(result);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="card">
      <h2>🌦 React Weather App</h2>

      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
      />

      <button onClick={getWeather}>Search</button>

      {error && <p className="error">{error}</p>}

      {data && (
        <div className="result">
          <h3>{data.location.name}</h3>
          <p>🌡 {data.current.temp_c} °C</p>
          <p>💧 {data.current.humidity}%</p>
          <p>🌬 {data.current.wind_kph} km/h</p>
        </div>
      )}
    </div>
  );
}
