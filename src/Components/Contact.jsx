import React from "react";
import "./Contact.css";
const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-container">
        <h1>Contact Us</h1>
        <p className=""></p>

        <form className="contact-form" action="">
          <input type="text" placeholder="Your Name" required />
          <input type="text" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="subit">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
