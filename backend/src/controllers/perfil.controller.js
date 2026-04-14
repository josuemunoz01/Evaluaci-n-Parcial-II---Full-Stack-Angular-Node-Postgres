const perfilService = require("../services/perfil.service");

// Expresiones regulares para validación
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9]{8}$/;

// Función auxiliar para validar datos repetitivos
const validarDatosPerfil = (data) => {
  let { nombre, apellido, edad, correo, telefono } = data;

  // Forzamos la conversión a número por si Angular o Postman lo envían como texto
  const edadNumerica = Number(edad);

  if (!nombre || !apellido || edad === undefined || !correo || !telefono) {
    return "Todos los campos son obligatorios.";
  }
  // Ahora evaluamos la variable ya convertida
  if (isNaN(edadNumerica) || edadNumerica <= 0) {
    return "La edad debe ser un valor numérico válido mayor a cero.";
  }
  if (!emailRegex.test(correo)) {
    return "El formato del correo es inválido.";
  }
  if (!phoneRegex.test(telefono)) {
    return "El teléfono debe contener exactamente 8 dígitos numéricos.";
  }
  return null;
};

// POST /perfil
const crearPerfil = async (req, res) => {
  const errorValidacion = validarDatosPerfil(req.body);
  if (!req.body.usuario_id)
    return res.status(400).json({ error: "Falta el usuario_id" });
  if (errorValidacion) return res.status(400).json({ error: errorValidacion });

  try {
    // Verificar si ya tiene perfil para evitar duplicados
    const existe = await perfilService.obtenerPerfilPorUsuario(
      req.body.usuario_id,
    );
    if (existe)
      return res.status(400).json({ error: "El usuario ya tiene un perfil." });

    const nuevoPerfil = await perfilService.crearPerfil(req.body);
    res
      .status(201)
      .json({ mensaje: "Perfil creado exitosamente", perfil: nuevoPerfil });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Error interno del servidor al crear el perfil" });
  }
};

// GET /perfil?usuario_id=1
const obtenerPerfil = async (req, res) => {
  const { usuario_id } = req.query; // Lo leemos de la URL
  if (!usuario_id)
    return res.status(400).json({ error: "Debe proporcionar el usuario_id" });

  try {
    const perfil = await perfilService.obtenerPerfilPorUsuario(usuario_id);
    if (!perfil) return res.status(404).json({ error: "Perfil no encontrado" });

    res.status(200).json(perfil);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener el perfil" });
  }
};

// PUT /perfil
const actualizarPerfil = async (req, res) => {
  const errorValidacion = validarDatosPerfil(req.body);
  if (!req.body.usuario_id)
    return res.status(400).json({ error: "Falta el usuario_id" });
  if (errorValidacion) return res.status(400).json({ error: errorValidacion });

  try {
    const perfilActualizado = await perfilService.actualizarPerfil(
      req.body.usuario_id,
      req.body,
    );
    if (!perfilActualizado)
      return res
        .status(404)
        .json({ error: "Perfil no encontrado para actualizar" });

    res.status(200).json({
      mensaje: "Perfil actualizado exitosamente",
      perfil: perfilActualizado,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error interno al actualizar el perfil" });
  }
};

module.exports = { crearPerfil, obtenerPerfil, actualizarPerfil };
