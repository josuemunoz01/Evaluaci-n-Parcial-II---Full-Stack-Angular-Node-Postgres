const express = require("express");
const router = express.Router();
const perfilController = require("../controllers/perfil.controller");

router.post("/", perfilController.crearPerfil);
router.get("/", perfilController.obtenerPerfil);
router.put("/", perfilController.actualizarPerfil);

module.exports = router;
