import "../css/About.css";

// SVGS
import { Coffee } from "lucide-react";
import { Medal } from "lucide-react";
import { Leaf } from "lucide-react";
import { Bean } from "lucide-react";

function About() {
  const cards = [
    {
      icon: <Bean />,
      title: "Premium Beans",
      desc: "Sourced from the finest coffee farms around the world."
    },
    {
      icon: <Medal />,
      title: "Award Winning",
      desc: "Recognized for excellence in coffee craftsmanship."
    },
    {
      icon: <Leaf />,
      title: "Sustainable",
      desc: "Committed to ethical and eco-friendly practices."
    },
    {
      icon: <Coffee />,
      title: "Made with Love",
      desc: "Every cup crafted with passion and care."
    }
  ];

  return (
    <div className="container__about">
      <section className="hero__about">
        <main className="hero">
            <small className="breadcrumb">
                Our Story
            </small>
          <header className="title__hero">
            <h3 className="title__about">
                Where Passion Meets <span className="accent">Perfection</span>
            </h3>
            <p className="subtitle__about">
              Since 2015, we've been dedicated to bringing you the finest coffee experience. 
              From bean selection to the final pour, we ensure every step meets our high standards.
            </p>
          </header>
          <div className="about-img-wrapper"></div>
          <h3 className="heading__about">
            Crafting Excellence
          </h3>
          <p className="subheading__about">
            Our master baristas undergo rigorous training to ensure every cup of coffee is a masterpiece. 
            We believe in the art of coffee making and the science behind every perfect extraction.

            From sustainable sourcing to expert roasting, 
            we're committed to delivering an exceptional experience in every cup. 
            Our passion for coffee drives us to continuously innovate and perfect our craft.
          </p>
        </main>
      </section>
      <div className="decorative-divider"></div>
      <section className="showcase__about">
        <div className="about-display">
          {cards.map((card, idx) => (
            <div key={idx} className="about-card">
              <span className="about-icon">{card.icon}</span>
              <h4 className="about-title">{card.title}</h4>
              <p className="about-desc">{card.desc}</p>
            </div>
          ))}
        </div>
        <ul className="stats__about">
          <li className="stat__about">
            <span className="value__about">20+</span>
            <span className="text__about">Years of Excellence</span>
          </li>
           <li className="stat__about">
            <span className="value__about">250k+</span>
            <span className="text__about">Happy Customers</span>
          </li>
          <li className="stat__about">
            <span className="value__about">10+</span>
            <span className="text__about">Coffeeshops Globally</span>
          </li>
           <li className="stat__about">
            <span className="value__about">100%</span>
            <span className="text__about">Customer Satisfaction</span>
          </li>
        </ul>
      </section>
    </div>
  );
}

export default About;
