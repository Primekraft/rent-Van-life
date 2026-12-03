import about from "../assets/about2.jpg"
export default function About() {
  return (

    <>
      <div className="about-section">
        <div className="image-container">
          <img src={about} alt=" a guy sitting down and eating  a snackduring a holiday trip"/>
        </div>
        <div className="about-content">
          <h2> Dont squeeze in a sedan when you could relax
            in a van.</h2>
          <p> Our mission is to enliven your road trip with
            the perfect travel van rental. Our vans are recertified before each trip to ensure
            your travel plans can go off without a hitch.<br /> <br/>
            Our team is a full of vanlife enthusiants who know firsthand the magic of touring the world on 4 wheels.</p>
          <div className="about-cta">
            <h3> Your destination is waiting. <br />
              Your van is ready. </h3>
            <button className="explore-vans-btn"> Explore our vans</button>
          </div>
        </div>


      </div>


  </>)
}
