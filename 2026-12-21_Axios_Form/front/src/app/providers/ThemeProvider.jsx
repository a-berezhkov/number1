import { useState } from "react";
import { HelloContext } from "../context/HelloContext";

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("black");

  return <HelloContext value={{ theme, setTheme }}>{children}</HelloContext>;
}

export default ThemeProvider;
