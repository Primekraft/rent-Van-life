import React from "react";
import { Link } from "react-router-dom";

export default function VanCard({id, name, price, description, imageUrl, type}) {



    let spanClass = ""

    if (type === "simple") {
      spanClass = 'simple'
    }

    else if (type === "rugged") {
      spanClass = "rugged"
    }

    else if (type === "luxury") {
      spanClass = "luxury"
    }




  return (

    <>
      <Link className="van-link" to={`/vans/${id}`}>
        <div className="product-card">
          <div className="van-img-container">
            <img src={imageUrl} alt={`an image of${name}`} className="van-img" />
          </div>
          <div className="van-text">
            <h2>  {name} <span> ${price}/day</span></h2>

          </div>


          <span className={spanClass}>{type}</span>


        </div>
      </Link>


    </>

  )
}
