import { useContext } from "react";
import { Link, Outlet } from "react-router";
import { AuthContext } from "../context/AuthContext";


import "./Layout.css";

function Layout() {
  // Достаем состояние пользователя и функцию для изменений из контекста
  // Контекст создается в app/context/AuthContext
  // Прокидывается с помощью Provider (app/providers/AuthProvider и main.jsx)
  const { user, logout } = useContext(AuthContext);

  const logOut = () => {
    if (confirm("Are really want quit?")) logout();
  };

  return (
    <>
      <nav className="nav">
        <Link to={"/"}>Ads</Link>
        <Link to={"/cat"}>Category</Link>
        {user?.user?.role === "user" && <Link to={"/"}> Тестовый линк</Link>}

        {user ? (
          <>
            <a href="#" onClick={logOut}>
              LogOut
            </a>
            <span> {user.email} </span>
          </>
        ) : (
          <>
            <Link to={"/reg"}>Registration</Link>
            <Link to={"/auth"}>Auth</Link>
          </>
        )}
      </nav>

      <Outlet />
    </>
  );
}

export default Layout;
