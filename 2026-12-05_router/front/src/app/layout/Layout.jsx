import { useContext, useEffect } from "react";
import { Link, Outlet } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { clearUserStorage, getStorageUser } from "../../lib/userStorage";

import './Layout.css'

function Layout() {
  // Достаем состояние пользователя и функцию для изменений из контекста
  // Контекст создается в app/context/AuthContext
  // Прокидывается с помощью Provider (app/providers/AuthProvider и main.jsx)
  const { user, setUser } = useContext(AuthContext);


  // Для того что бы после перезагрузки не слетал пользователь
  useEffect(() => {
    // Достаем пользователя из localStorage
    const u = getStorageUser();
    // Если он есть заносим в состояние
    if (u) setUser(u);
  }, []);
  // Нет связи с пользователем (toast) | loader

  const logOut = () => {
    if (confirm("Are really want quit?")) {
      setUser(null); // очищаем состояние 
      clearUserStorage(); // удаляем user, accessToken, refreshToken из localstorage
    }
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
