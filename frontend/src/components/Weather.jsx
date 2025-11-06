import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) return setError("Please enter a city name");
    setError("");
    try {
      const res = await axios.get(`https://infohub-backend-b8gz3veiy-bhuvan-chandra-gudurus-projects.vercel.app/api/weather?city=${city}`);
      setData(res.data);
    } catch {
      setError("Unable to fetch weather data");
    }
  };

  return (
    <div className="card">
      <h2>🌦 Weather Information</h2>
      <div className="input-group">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button onClick={getWeather}>Get Weather</button>
      </div>

      {error && <p className="error">{error}</p>}
      {data && (
        <div className="result">
          <p><strong>City:</strong> {data.city}</p>
          <p><strong>Temperature:</strong> {data.temp_c} °C</p>
          <p><strong>Condition:</strong> {data.condition}</p>
          <img src={data.icon} alt="weather icon" />
        </div>
      )}
    </div>
  );
}

export default Weather;
