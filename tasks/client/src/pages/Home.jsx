//Task 7

import { NavLink } from "react-router-dom"
import { About } from "./About"
import { Services } from "./Services"
import { Contact } from "./Contact"

export const Home=()=>{
    return(
        <>
        <section className="section-hero">
    <div className="container grid grid-two-cols">

      <div className="hero-content">
        <p>Welcome to Our Platform</p>
        <h1>Build Fast, Modern & Secure Web Apps</h1>
        <p>
          We help developers and businesses build scalable, secure, and 
          high-performance applications using modern technologies.
        </p>

        <div>
          <button className="gs"><NavLink to="/services">Get Started</NavLink></button>
          <button className="secondary-btn"><NavLink to="/about">Learn More</NavLink></button>
        </div>
      </div>

      <div className="hero-image">
        <img src="../images/home.png" alt="hero" />
      </div>

    </div>
  </section>

  <section className="section-analytics">
    <div className="container grid grid-four-cols">

      <div className="div1">
        <h2>10k+</h2>
        <p>Users</p>
      </div>

      <div className="div1">
        <h2>500+</h2>
        <p>Projects</p>
      </div>

      <div className="div1">
        <h2>24/7</h2>
        <p>Support</p>
      </div>

      <div className="div1">
        <h2>99%</h2>
        <p>Satisfaction</p>
      </div>

    </div>
  </section>
  <About/>
<Services/>
<Contact/>
 </>
    )
}