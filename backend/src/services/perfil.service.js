const pool = require("../config/db");

// 1. Crear Perfil (POST)
const crearPerfil = async (perfilData) => {
  const query = `
        INSERT INTO perfil (usuario_id, nombre, apellido, edad, correo, telefono) 
        VALUES ($1, $2, $3, $4, $5, $6) 
        RETURNING *;
    `;
  const values = [
    perfilData.usuario_id,
    perfilData.nombre,
    perfilData.apellido,
    perfilData.edad,
    perfilData.correo,
    perfilData.telefono,
  ];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

// 2. Obtener Perfil (GET)
const obtenerPerfilPorUsuario = async (usuario_id) => {
  const query = "SELECT * FROM perfil WHERE usuario_id = $1;";
  const { rows } = await pool.query(query, [usuario_id]);
  return rows.length > 0 ? rows[0] : null;
};

// 3. Actualizar Perfil (PUT)
const actualizarPerfil = async (usuario_id, perfilData) => {
  const query = `
        UPDATE perfil 
        SET nombre = $1, apellido = $2, edad = $3, correo = $4, telefono = $5 
        WHERE usuario_id = $6 
        RETURNING *;
    `;
  const values = [
    perfilData.nombre,
    perfilData.apellido,
    perfilData.edad,
    perfilData.correo,
    perfilData.telefono,
    usuario_id,
  ];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

module.exports = {
  crearPerfil,
  obtenerPerfilPorUsuario,
  actualizarPerfil,
};
