const pool = require("../config/db");

const validarCredenciales = async (correo, password) => {
  // Consulta parametrizada: Protege la base de datos
  const query =
    "SELECT id, correo FROM usuarios WHERE correo = $1 AND password = $2";
  const { rows } = await pool.query(query, [correo, password]);

  // Si encuentra una fila, devuelve el usuario. Si no, devuelve null.
  return rows.length > 0 ? rows[0] : null;
};

module.exports = {
  validarCredenciales,
};
