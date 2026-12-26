import { createContext, useContext, useState } from "react";
import { leer, guardar, borrar } from "../services/storage.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // La sesión se lee al arrancar: así sigue activa al recargar
  const [usuario, setUsuario] = useState(() => leer("sesion", null));

  // Devuelve false si el correo ya existe
  function register(nombre, correo, password) {
    const usuarios = leer("usuarios", []);
    if (usuarios.some((u) => u.correo === correo)) return false;
    guardar("usuarios", [...usuarios, { nombre, correo, password }]);
    return true;
  }

  // Devuelve false si los datos no coinciden
  function login(correo, password) {
    const u = leer("usuarios", []).find((x) => x.correo === correo && x.password === password);
    if (!u) return false;
    const sesion = { nombre: u.nombre, correo: u.correo };
    guardar("sesion", sesion);
    setUsuario(sesion);
    return true;
  }

  function logout() {
    borrar("sesion");
    setUsuario(null);
  }

  return <AuthContext.Provider value={{ usuario, register, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
