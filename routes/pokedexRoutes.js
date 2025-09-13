const express = require("express");
const router = express.Router();
const pokedexController = require("../controllers/pokedexController");

router.get("/", pokedexController.showPokedex);
router.post("/add", pokedexController.addPokemon);

module.exports = router;