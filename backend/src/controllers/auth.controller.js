const authService = require("../services/auth.service");

const login = async (req, res) => {
  const { correo, password } = req.body;

  // Validación básica: Campos obligatorios
  if (!correo || !password) {
    return res
      .status(400)
      .json({ error: "Correo y contraseña son obligatorios" });
  }

  try {
    const usuario = await authService.validarCredenciales(correo, password);

    if (!usuario) {
      // Mensaje exacto requerido por la rúbrica
      return res.status(401).json({ error: "Credenciales incorrectas" });
    }

    res.status(200).json({
      mensaje: "Acceso exitoso",
      usuario: usuario,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

module.exports = { login };
