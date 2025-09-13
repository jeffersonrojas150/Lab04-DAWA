const express = require("express");
const app = express();
const path = require("path");

// Middleware para parsear datos de formularios
app.use(express.urlencoded({ extended: false }));

// Configurar el motor de vistas
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Servir archivos estáticos desde "public"
app.use(express.static(path.join(__dirname, "public")));


// Importar rutas
const mainRoutes = require("./routes/mainRoutes");
const pokedexRoutes = require("./routes/pokedexRoutes");

// Usar rutas
app.use("/pokedex", pokedexRoutes);
app.use("/", mainRoutes);

app.use((req, res, next) => {
    res.status(404).render('notFound', { url: req.originalUrl });
});

// Iniciar el servidor
const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
