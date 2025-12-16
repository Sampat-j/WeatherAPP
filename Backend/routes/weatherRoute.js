const express = require("express");
const axios = require("axios");
const authMiddleware = require("../middlewares/authmiddleware");

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  const { city } = req.query;

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`
    );

   res.json({
  city: response.data.name,
  temperature: response.data.main.temp,
  humidity: response.data.main.humidity,
  condition: response.data.weather[0].description,
  lat: response.data.coord.lat,
  lon: response.data.coord.lon
});
  } catch (err) {
    res.status(400).json({ message: "City not found" });
  }
});

module.exports = router;
