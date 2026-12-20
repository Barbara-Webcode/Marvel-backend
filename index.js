// Les imports
const express = require("express");
const cors = require("cors");
const axios = require("axios");
const dotenv = require("dotenv").config();
const KEY_MARVEL = process.env.MARVEL_API_KEY;

// Création du serveur
const app = express();

// Les Middlewares
app.use(
  cors({
    origin: ["https://comics-marv.netlify.app", "http://localhost:5173"],
  }),
);
app.use(express.json());

// Route de test
app.get("/", async (req, res) => {
  try {
    return res.status(200).json({ message: "Marvel server is running" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Affiche l'accueil
app.get("/homePage", async (req, res) => {
  try {
    return res.status(200).json("Bienvenue sur la route d'accueil");
  } catch (error) {
    console.log("Clé Marvel :", KEY_MARVEL); // si ça affiche undefined, le .env n'est pas lu
    return res.status(500).json({ message: error.message });
  }
});

//Affiche tous les personnages
app.get("/characters", async (req, res) => {
  try {
    const { name, skip, limit } = req.query;
    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/characters?apiKey=${KEY_MARVEL}&name=${name || ""}&skip=${skip || 0}&limit=${limit || 100}`,
    );
    return res.status(200).json(response.data);
  } catch (error) {
    console.log("Clé Marvel :", KEY_MARVEL); // si ça affiche undefined, le .env n'est pas lu
    console.log(error.response?.data); // le vrai message d'erreur de l'API du Réacteur
    return res.status(500).json({ message: error.message });
  }
});
//  Affiche le personnage
app.get("/character/:characterId", async (req, res) => {
  try {
    // console.log(req.params);
    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/character/${req.params.characterId}?apiKey=${KEY_MARVEL}`,
    );
    return res.status(200).json(response.data);
  } catch (error) {
    console.log(error.response?.data);
    return res.status(500).json({ message: error.message });
  }
});
//  Affiche toutes les BD !
app.get("/comics", async (req, res) => {
  try {
    const { title, skip, limit } = req.query;
    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/comics?apiKey=${KEY_MARVEL}&title=${title || ""}&skip=${skip || 0}&limit=${limit || 100}`,
    );
    return res.status(200).json(response.data);
  } catch (error) {
    console.log(error.response?.data);

    return res.status(500).json({ message: error.message });
  }
});
//  Affiche les BD liés aux personnages
app.get("/comics/:characterId", async (req, res) => {
  try {
    console.log(req.params);
    //   { characterId: '5fcf91f4d8a2480017b91453' }

    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/comics/${req.params.characterId}?apiKey=${KEY_MARVEL}`,
    );
    return res.status(200).json(response.data);
  } catch (error) {
    console.log(error.response?.data);
    return res.status(500).json({ message: error.message });
  }
});
// Affiche une BD
app.get("/comic/:comicId", async (req, res) => {
  try {
    console.log(req.params);

    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/comic/${req.params.comicId}?apiKey=${KEY_MARVEL}`,
    );
    return res.status(200).json(response.data);
  } catch (error) {
    console.log(error.response?.data); // le vrai message d'erreur de l'API du Réacteur
    return res.status(500).json({ message: error.message });
  }
});

app.all(/.*/, (req, res) => {
  return res.status(404).json("Not found");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is started 🦸 a port ${PORT}`);
});
