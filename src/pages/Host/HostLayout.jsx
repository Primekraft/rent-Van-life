import React from "react";
import { Link, NavLink} from "react-router-dom";
import { Outlet } from "react-router";
export default function HostLayout() {

  const isActiveStyle = {
    fontWeight: "bold",
      textDecoration: "underline",
     color: "#161616"
  }
  return (

    <>

      <NavLink end to="/host" style={({isActive})=> isActive? isActiveStyle: null}>Dashboard </NavLink>
      <NavLink end to="/host/reviews"  style={({isActive})=> isActive? isActiveStyle: null}>Reviews</NavLink>
      <NavLink end to="/host/income"  style={({isActive})=> isActive? isActiveStyle: null} >Income</NavLink>
      <NavLink end style={(isActive)=>isActive? isActiveStyle: null} to="/host/vans"> Vans </NavLink>
      <Outlet/>
  </>)
}
