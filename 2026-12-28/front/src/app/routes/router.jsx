import { createBrowserRouter } from "react-router";
import Layout from "../layouts/Layout";
import NotFound from "../../pages/not-found-page/NotFound";
import TripsPage from "../../pages/trips/TripsPage";
import TripsNewPage from "../../pages/trips/TripsNewPage";
import CharacterPage from "../../pages/characters/CharacterPage";
import CharacterNewPage from "../../pages/characters/CharacterNewPage";
import CharactersPage from "../../pages/characters/CharactersPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        path: "/",
        element: <TripsPage />,
      },
      {
        path: "/trips",
        element: <TripsPage />,
      },

      {
        path: "/trips/new",
        element: <TripsNewPage />,
      },
      {
        path: "/characters",
        element: <CharactersPage />,
      },
      {
        path: "/characters/:id",
        element: <CharacterPage />,
      },
      {
        path: "/characters/new",
        element: <CharacterNewPage />,
      },
    ],
  },
]);

export default router;
