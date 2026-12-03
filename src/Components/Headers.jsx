import { Link, NavLink } from "react-router-dom";
import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
export default function Headers() {
  return (<>

    <header>
            <Link className="site-logo" to="/">#VanLife</Link>
      <nav>
        <NavLink to="/host" className={({isActive})=> isActive? "active_link": ""}> Host </NavLink>
              <NavLink to="/about" className={({isActive})=> isActive? "active_link": ""}>About</NavLink>
        <NavLink to="/vans" className={({ isActive }) => isActive ? "active_link" : ""}>Vans</NavLink>

            </nav>
    </header>
    <Outlet />
    <Footer/>
  </>)
}
