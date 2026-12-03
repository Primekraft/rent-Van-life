
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useParams } from "react-router-dom";
import { Outlet } from "react-router-dom";

export default function HostVanLayout() {

  const params = useParams()

  const [van, setVan] = React.useState([])

  async function getVan() {
    const response = await fetch(`/api/host/vans/${params.id}`)
    const data = await response.json()
    setVan(data.vans)
 console.log(data.vans)
  }

  React.useEffect(() => {
     getVan()
  }, [])

  const vanElement = van.map((van) => {
    return (<div className="van-tile">
      <div className="host-van-img-container"> <img src={van.imageUrl} /></div>
      <div className="content"><span className={`${van.type}`}>{van.type}</span>
        <h2>{van.name}</h2>
        <h2>{van.price}/day</h2>
      </div>

    </div>)
  })

  const isActiveStyle = {
    fontWeight: "bolder",
      textDecoration: "underline",
     color: "#161616",
  }

  return (

    <>

      <div className="host-vans-layout">
        <Link to=".." relative="path"> &larr; <span  >Back to all vans</span> </Link>
        {vanElement}
        <NavLink style={({ isActive })=>isActive? isActiveStyle: null}  end to={``}> details</NavLink>
        <NavLink style={({ isActive })=>isActive? isActiveStyle: null} to={`pricing`}> Pricing</NavLink>
        <NavLink style={({ isActive })=>isActive? isActiveStyle: null} to={`photos`}> Photos</NavLink>
        <Outlet/>
      </div>

  </>)
}
