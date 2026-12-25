import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import router from "./app/routes/router.jsx";
import ThemeProvider from "./app/providers/ThemeProvider.jsx";
import CharactersProvider from "./app/providers/CharactersProvider.jsx";

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <CharactersProvider>
      <RouterProvider router={router} />,
    </CharactersProvider>
  </ThemeProvider>,
);
