const pokemons = [];

const pokedexController = {
    showPokedex: (req, res) => {
        res.render("pokedex", { title: "Pokedex", pokemons: pokemons });
    },
    addPokemon: (req, res) => {
        const { nombre, numero, tipo1, tipo2, region } = req.body;

        pokemons.push({ nombre, numero, tipo1, tipo2, region });

        res.redirect("/pokedex");
    }
};

module.exports = pokedexController;
