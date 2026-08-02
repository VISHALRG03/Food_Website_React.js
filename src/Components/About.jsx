import React from "react";
import "./About.css";
import img from "../assets/Biryani.avif";
const About = () => {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-text">
          <h1>About Us</h1>
          <br />
          <p>
            welcome to our website! we are passionate about building beautiful
            and functional web application. Our goal is to provide the best user
            experience with mordern technologies.
          </p>
          <br />
          <p>
            Biryani is a fragrant, celebratory Indian mixed rice dish layered
            with marinated meat, fish, or vegetables, and slow-cooked with ghee
            and aromatic spices. Its name stems from the Persian word birian
            ("fried before cooking"), though the dish itself was invented and
            perfected in India, blending Central Asian dum (steam-cooking)
            techniques with local ingredients.
          </p>
          <br />
          <p>
            We don't just sell food — we share a piece of our home. Every masala
            carries the warmth of our kitchen in Kherwara and the love of our
            family.
          </p>
          <br />
          <button className="about-btn">Learn More</button>
        </div>

        <div className="about-image">
          <img src={img} alt="about" />
        </div>
      </div>
    </section>
  );
};

export default About;
