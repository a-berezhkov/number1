import { createBrowserRouter } from "react-router";
import Layout from "../layout/Layout";
import RegistrationPage from "../../pages/RegistrationPage";
import LoginForm from "../../components/users/UsersForm/LoginForm";
import CategoriesPage from "../../pages/CategoriesPage";
import AdsPage from "../../pages/AdsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <AdsPage />,
      },
      {
        path: "/cat",
        element: <CategoriesPage />,
      },
       {
        path: "/reg",
        element: <RegistrationPage />,
      },
       {
        path: "/auth",
        element: <LoginForm />,
      },
    ],
  },
]);

export default router;
