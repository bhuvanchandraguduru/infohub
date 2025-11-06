const express = require('express')
const cors = require('cors')
const axios = require('axios')
const dotenv = require('dotenv')

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

// 🌦 Weather API
app.get("/api/weather", async (req, res) => {
  const { city } = req.query;
  if (!city) return res.status(400).json({ error: "City is required" });

  try {
    const response = await axios.get(
      `https://api.weatherapi.com/v1/current.json?key=${WEATHER_API_KEY}&q=${city}`
    );
    console.log(response)
    const data = response.data;
    res.json({
      city: data.location.name,
      temp_c: data.current.temp_c,
      condition: data.current.condition.text,
      icon: data.current.condition.icon,
    });
  } catch {
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});

// 💱 Currency API
app.get("/api/currency", async (req, res) => {
  const { amount = 1 } = req.query;
  try {
    const response = await axios.get("https://api.exchangerate-api.com/v4/latest/INR");
    const rates = response.data.rates;
    res.json({
      usd: (amount * rates.USD).toFixed(2),
      eur: (amount * rates.EUR).toFixed(2),
    });
  } catch {
    res.status(500).json({ error: "Failed to fetch currency data" });
  }
});

// 💬 Quote API
app.get("/api/quote", async (req, res) => {
  try {
    const response = await fetch("https://zenquotes.io/api/random");
    const data = await response.json();

    // ZenQuotes returns an array, so access first element
    const quote = data[0];

    res.json({
      success: true,
      data: {
        text: quote.q,
        author: quote.a,
      },
    });
  } catch (err) {
    console.error("Quote error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch quote" });
  }
});


app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
