import React from "react";
import { NavLink } from "react-router";

import { useParams } from "react-router";

import { Link } from "react-router";
export default function Vans() {

  // const params = useParams()
  // console.log(params)

  const [vans, setVans] = React.useState([])




 async function getHostVans() {
   try {
     const response = await fetch('/api/host/vans')
     const data = await response.json()
  console.log(data)
     setVans(data.vans)
   }

   catch (error) {
     console.error(error)
   }
 }

 React.useEffect(() => {
   getHostVans()
 }, [])






  const vansElement = vans.map((van) => (

    <Link to={`/host/vans/${van.id}`}>
     <div className="van-tile" key={van.id}> <div className="van-img-container"> <img src={van.imageUrl} /></div>
        <div className="van-content"> <h2>{van.name}</h2>
          <p>${van.price}/day</p></div> </div>
   </Link>
  ))

  return (<>
    <div className="host-vans-container">
      <h1> Your listed vans </h1>

      <div className="host-vans-container">
        {vansElement}


      </div>
    </div>
  </>)
}
