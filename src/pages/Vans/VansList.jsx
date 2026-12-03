import React from "react"

import VanCard from "./VanCard.jsx"
import { data } from "react-router"


export default function Vanslist() {

const [vanList, setVanList] = React.useState([])


  async function getVanList() {
    try {
      const response = await fetch("/api/vans")

      const data = await response.json()

      setVanList(data.vans)
      console.log(data.vans)
    }

    catch (error) {
      console.error(error)
}

  }

  React.useEffect(() => {
    getVanList()
  }, [])

  console.log(vanList)



  return (

    <>
      <h1> Vans page goes here </h1>



      <div className="Product-list">

      {

 vanList.map((van) => {
        return  <VanCard key={van.id} id={van.id}
            name={van.name}
            price={van.price}
            description={van.description}
            imageUrl={van.imageUrl}
            type={van.type}
          />
        })

        }
      </div>

  </>)
}
