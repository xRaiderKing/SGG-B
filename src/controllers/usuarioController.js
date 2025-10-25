import Usuario from "../models/usuario.js";
import { generarToken } from "../utils/generarToken.js";


// Crear usuario
export const crearUsuario = async (req, res) => {
  try {
    const { nombre, apellidos,correo, contrasena, rol } = req.body;

    // Validar si ya existe el correo
    const usuarioExistente = await Usuario.findOne({ correo });
    if (usuarioExistente)
      return res.status(400).json({ mensaje: "El correo ya está registrado" });

    const nuevoUsuario = new Usuario({ nombre, apellidos,correo, contrasena, rol });
    await nuevoUsuario.save();

    res.status(201).json({
      mensaje: "Usuario creado correctamente",
      usuario: nuevoUsuario,
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear usuario", error: error.message });
  }
};

// Iniciar Sesión
export const loginUsuario = async (req, res) => {
  try {
    const { correo, contrasena } = req.body;

    const usuario = await Usuario.findOne({ correo }).select("+contrasena");
    if (!usuario)
      return res.status(404).json({ mensaje: "Usuario no encontrado" });

    const contrasenaValida = await usuario.compararContrasena(contrasena);
    if (!contrasenaValida)
      return res.status(401).json({ mensaje: "Contraseña incorrecta" });

    const token = generarToken(usuario);

    res.json({
      mensaje: "Inicio de sesión exitoso",
      token,
      usuario,
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error en el inicio de sesión", error: error.message });
  }
};


// Traer todos los usuarios
export const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener usuarios", error: error.message });
  }
};

// Traer un usuario en especifico
export const obtenerUsuarioPorId = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);
    if (!usuario)
      return res.status(404).json({ mensaje: "Usuario no encontrado" });

    res.json(usuario);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener usuario", error: error.message });
  }
};

// Actualizar usuario
export const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const datos = req.body;

    const usuarioActualizado = await Usuario.findByIdAndUpdate(id, datos, {
      new: true,
      runValidators: true,
      context: "query",
    });

    if (!usuarioActualizado)
      return res.status(404).json({ mensaje: "Usuario no encontrado" });

    res.json({
      mensaje: "Usuario actualizado correctamente",
      usuario: usuarioActualizado,
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar usuario", error: error.message });
  }
};

// Eliminar un usuario
export const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    const usuarioEliminado = await Usuario.findByIdAndDelete(id);
    if (!usuarioEliminado)
      return res.status(404).json({ mensaje: "Usuario no encontrado" });

    res.json({ mensaje: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar usuario", error: error.message });
  }
};
