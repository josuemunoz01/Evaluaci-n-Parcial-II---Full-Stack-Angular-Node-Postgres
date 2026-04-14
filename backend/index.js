const express = require("express");
const cors = require("cors");
require("dotenv").config();

const perfilRoutes = require("./src/routes/perfil.routes");
const authRoutes = require("./src/routes/auth.routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/perfil", perfilRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Servidor Backend ejecutándose en http://localhost:${PORT}`);
});
