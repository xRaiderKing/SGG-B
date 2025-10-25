import mongoose from "mongoose";
import { encriptarContrasena, compararContrasena } from "../utils/encriptar.js";

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true,
    },
    apellidos: {
      type: String,
      required: [true, "El apellido es obligatorio"],
      trim: true,
    },
    correo: {
      type: String,
      required: [true, "El correo es obligatorio"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Por favor ingresa un correo válido"],
    },
    contrasena: {
      type: String,
      required: [true, "La contraseña es obligatoria"],
      minlength: [6, "Debe tener al menos 6 caracteres"],
      select: false, // no se muestra al hacer consultas
    },
    rol: {
      type: String,
      enum: ["usuario", "administrador", "capitan"], // ⚠️ corregido "admintrador"
      default: "usuario",
    },
    activo: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true, versionKey: false }
);


// Encriptar antes de guardar
usuarioSchema.pre("save", async function (next) {
  if (!this.isModified("contrasena")) return next();
  this.contrasena = await encriptarContrasena(this.contrasena);
  next();
});

// Encriptar al actualizar (si cambia la contraseña)
usuarioSchema.pre("findOneAndUpdate", async function (next) {
  const update = this.getUpdate();

  if (update?.contrasena) {
    update.contrasena = await encriptarContrasena(update.contrasena);
    this.setUpdate(update);
  }

  next();
});

// Comparar contraseñas
usuarioSchema.methods.compararContrasena = function (contrasenaIngresada) {
  return compararContrasena(contrasenaIngresada, this.contrasena);
};

// Quitar contraseña del JSON de salida
usuarioSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.contrasena;
  return obj;
};

const Usuario = mongoose.model("Usuario", usuarioSchema);
export default Usuario;
