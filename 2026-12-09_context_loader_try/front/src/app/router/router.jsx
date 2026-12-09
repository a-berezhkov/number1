import { createBrowserRouter } from "react-router";
import Layout from "../layout/Layout";
import RegistrationPage from "../../pages/RegistrationPage";
import LoginForm from "../../components/users/UsersForm/LoginForm";
import CategoriesPage from "../../pages/CategoriesPage";
import AdsPage from "../../pages/AdsPage";
import CategoryDetailPage from "../../pages/CategoryDetailPage";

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
      {
        // path: "/category/:id", // параметризированный запрос  /category/123/item/1
         path: "/category/:slonId", // параметризированный запрос  /category/123/item/1
        element: <CategoryDetailPage />,
      },
    ],
  },
]);

export default router;
