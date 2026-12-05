import { useContext } from "react";
import { Link, Outlet } from "react-router";
import { AuthContext } from "../context/AuthContext";

function Layout() {
  // TODO пользователь не пропадает после перезагрузки
  const { user } = useContext(AuthContext);
  console.log(user);


  // Нет связи с пользователем (toast) | loader 

  return (
    <>
      <nav>
        <Link to={"/"}>Ads</Link>
        <Link to={"/cat"}>Category</Link>
        {user?.user?.role === "user" && <Link to={"/"}> Тестовый линк</Link>}
        <Link to={"/reg"}>Registration</Link>
        <Link to={"/auth"}>Auth</Link>
      </nav>

      <Outlet />
    </>
  );
}

export default Layout;
