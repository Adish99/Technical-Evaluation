import { NavLink } from "react-router-dom"
import { useAuth } from "../store/auth"

export const About=()=>{
  const {userData}=useAuth();
  console.log(userData.username);
    return(
        <>
  <section className="section-hero">
        <div className="container grid grid-two-cols">

          <div className="hero-content">
            <p>Welcome {userData.username?`${userData?.username}  to our website`:` to our website`}</p>
            <p>Who We Are</p>
            <h1>We Build Powerful & Secure Digital Products</h1>
            <p>
              We are a team of passionate developers building high-quality web
              applications using modern technologies like MERN Stack, JWT Security,
              REST APIs, and scalable database systems.
            </p>

            <div>
              <button><NavLink to="/services">Our Services</NavLink></button>
              <button className="secondary-btn"><NavLink to="/contact">Contact Us</NavLink></button>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="../images/about.png"
              alt="about team"
            />
          </div>

        </div>
      </section>

      {/* ✅ OUR MISSION SECTION */}
      <section className="section-services">
        <div className="container">
          <h1>Our Mission</h1>
          <p style={{ marginTop: "2rem", maxWidth: "80rem" }}>
            Our mission is to deliver secure, high-performance, and user-friendly
            digital products that help businesses grow and developers build faster.
            We focus on clean code, scalable architecture, and modern design systems.
          </p>
        </div>
      </section>

      {/* ✅ ANALYTICS / ACHIEVEMENTS */}
      <section className="section-analytics">
        <div className="container grid grid-four-cols">

          <div className="div1">
            <h2>5+</h2>
            <p>Years Experience</p>
          </div>

          <div className="div1">
            <h2>400+</h2>
            <p>Happy Clients</p>
          </div>

          <div className="div1">
            <h2>800+</h2>
            <p>Completed Projects</p>
          </div>

          <div className="div1">
            <h2>100%</h2>
            <p>Commitment</p>
          </div>

        </div>
      </section>

      {/* ✅ WHY CHOOSE US */}
      <section className="section-services">
        <div className="container">
          <h1>Why Choose Us?</h1>
        </div>

        <div className="container grid grid-three-cols">

          <div className="card">
            <div className="card-details">
              <h2>Modern Tech</h2>
              <p>We use MERN stack, JWT, Zod, and modern UI frameworks.</p>
            </div>
          </div>

          <div className="card">
            <div className="card-details">
              <h2>Secure Systems</h2>
              <p>Authentication, authorization & data protection are our priority.</p>
            </div>
          </div>

          <div className="card">
            <div className="card-details">
              <h2>Fast Delivery</h2>
              <p>We ensure fast development with clean, scalable architecture.</p>
            </div>
          </div>

        </div>
      </section>

      {/* ✅ TEAM SECTION */}
      <section className="section-registration">
        <div className="container grid grid-two-cols">

          <div className="reg-img">
            <img
              src="../images/services.png"
              alt="team"
            />
          </div>

          <div className="registration-form">
            <h1>Meet Our Team</h1>
            <p style={{ marginTop: "2rem" }}>
              Our team consists of backend engineers, frontend developers, and UI/UX
              designers who work collaboratively to deliver world-class products.
            </p>

            <ul style={{ marginTop: "2rem" }}>
              <li>✔ MERN Stack Developers</li>
              <li>✔ UI/UX Designers</li>
              <li>✔ API & Database Specialists</li>
              <li>✔ DevOps & Security Engineers</li>
            </ul>
          </div>

        </div>
      </section>

      {/* ✅ CALL TO ACTION */}
      <section className="section-contact">
        <div className="container grid grid-two-cols">

          <div className="contact-content">
            <h1>Let’s Work Together</h1>
            <p style={{ marginTop: "2rem" }}>
              Have an idea? A startup? Or a business that needs scaling?
              Let’s build something powerful together.
            </p>

            <div style={{ marginTop: "3rem" }}>
              <button><NavLink to="/signup">Get Started</NavLink></button>
              <button className="secondary-btn"><NavLink to="/contact">Contact Us</NavLink></button>
            </div>
          </div>

          <div className="contact-img">
            <img
              src="../images/ui2.png"
              alt="contact"
            />
          </div>

        </div>
      </section>
        </>
    )
}