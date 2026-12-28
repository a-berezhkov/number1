import { Link, Outlet } from "react-router";

function Layout() {
  return (
    <div>
      <nav>
        <Link to={"/trips"}>Trips</Link>
        <Link to={"/trips/new"}>Create trips</Link>
        <Link to={"/characters"}>Characters</Link>
        <Link to={"/characters/new"}>Create characters</Link>
      </nav>


      <Outlet />
    </div>
  );
}

export default Layout;
