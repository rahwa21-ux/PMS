import React from "react";
import BackLink from "./BackLink";
import "./App.css";

const About = () => {
  return (
    <section id="features" className="features">
      <div className="container">
        <BackLink />
        <h2>About Us</h2>
        <p>
          PharmaPMS is designed to streamline your pharmacy operations, from
          inventory management to prescription records. Our goal is to provide a
          user-friendly platform that empowers pharmacists and ensures accurate,
          efficient, and organized management of your pharmacy.
        </p>
        <p>
          With a focus on simplicity and reliability, we are here to help you
          deliver better healthcare services while saving time and reducing
          stress.
        </p>
      </div>
    </section>
  );
};

export default About;
