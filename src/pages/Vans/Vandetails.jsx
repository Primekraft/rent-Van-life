import React from "react";
import { useParams } from "react-router";

export default function Vandetails() {

  const params = useParams()

  const[vanDetail, setVanDetail] = React.useState(null)


  async function getVandetails() {
    try {
      const response = await fetch(`/api/vans/${params.id}`)
      const data = await response.json()
      setVanDetail(data.vans)

    }

    catch (error) {
      console.error(error)
}
  }

  React.useEffect(() => {
    getVandetails()
  }, [params.id])

console.log(vanDetail)


  // }
  if(vanDetail){console.log(vanDetail.type)}

  return (
    <>

      <div className="van-detail-section">

        {vanDetail? <div className="van-inner-detail">
          <div className="van-detail-img-container">
            <img src={vanDetail.imageUrl} className="van-img" alt={`image of ${vanDetail.name}`} />
          </div>
          <div className="van-details-content">

            <span className={`${vanDetail.type}`}>  {vanDetail.type}</span>
            <h2> {vanDetail.name}</h2>
            <h3> ${vanDetail.price}/day</h3>
            <p>{vanDetail.description}</p>
            <button className="find-btn"> Rent this van</button>          </div>
        </div>
      : <p> Loading.......</p>}

</div>

  </>)
}
