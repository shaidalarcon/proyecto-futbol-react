import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());

const apiKey = process.env.API_KEY;

app.get("/api/teams", async (req, res) => {
  const countryId = 1161;
  try {
    const response = await fetch(
      `https://api.sportmonks.com/v3/football/teams/countries/${countryId}?api_token=${apiKey}`
    );

    if (!response.ok) {
      return res.status(response.status).json({ error: "Error en SportMonks" });
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/teams/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const response = await fetch(
      `https://api.sportmonks.com/v3/football/teams/${id}?api_token=${apiKey}&include=venue`
    );

    if (!response.ok) {
      return res.status(response.status).json({ error: "Equipo no encontrado" });
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3001;
app.listen(PORT, () =>
  console.log(`Backend corriendo en http://localhost:${PORT}`)
);