import { createContext, useContext, useEffect, useState } from "react";
import { leer, guardar } from "../services/storage.js";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(() => leer("tema", "claro"));

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    guardar("tema", tema);
  }, [tema]);

  const alternarTema = () => setTema((t) => (t === "claro" ? "oscuro" : "claro"));

  return <ThemeContext.Provider value={{ tema, alternarTema }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
