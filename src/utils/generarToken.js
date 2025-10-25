import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

/**
 * Genera un token JWT con los datos del usuario.
 * @param {Object} usuario - Objeto del usuario (debe contener _id y rol)
 * @returns {string} Token JWT firmado
 */
export const generarToken = (usuario) => {
  try {
    const payload = {
      id: usuario._id,
      rol: usuario.rol,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1d", 
    });

    return token;
  } catch (error) {
    console.error("Error al generar el token:", error);
    throw new Error("No se pudo generar el token");
  }
};
