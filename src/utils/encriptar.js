import bcrypt from "bcrypt";

/**
 * Encripta una contraseña de texto plano.
 * @param {string} contrasena - Contraseña sin encriptar.
 * @returns {Promise<string>} Contraseña encriptada.
 */
export const encriptarContrasena = async (contrasena) => {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(contrasena, salt);
};

/**
 * Compara una contraseña ingresada con la guardada en BD.
 * @param {string} contrasenaIngresada
 * @param {string} contrasenaHash
 * @returns {Promise<boolean>} true si coincide, false si no.
 */
export const compararContrasena = async (contrasenaIngresada, contrasenaHash) => {
  return bcrypt.compare(contrasenaIngresada, contrasenaHash);
};
