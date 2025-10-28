import '../css/Footer.css';
 
import { Instagram } from 'lucide-react';
import { Twitter } from 'lucide-react';
import { Facebook } from 'lucide-react';

function Footer() {
  return (
    <footer className="container__footer" aria-label="Site footer">
      <section className="footer-hero">
        <div className="hero__footer">
          <h3 className="title__footer">
            Cafee
          </h3>
          <p className="subtitle__footer">
            Crafting exceptional coffee experiences since 2015.
            Where every cup tells a story of passion, quality, and dedication.
          </p>
          <ul className="social-links" aria-label="Social media">
            <li className="social-tag">
              <a href="#!" aria-label="Instagram"><Instagram /></a>
            </li>
            <li className="social-tag">
              <a href="#!" aria-label="Facebook"><Facebook /></a>
            </li>
            <li className="social-tag">
              <a href="#!" aria-label="X (formerly Twitter)"><Twitter /></a>
            </li>
          </ul>
        </div>

        <div className="footer-content">
          <nav className="main-content" aria-label="Footer navigation">
            <ul className="product-links">
              <li className="nav-links-title"><h3 className="nav-link-title">Quick Links</h3></li>
              <li className="nav-link"><a href="#home">Home</a></li>
              <li className="nav-link"><a href="#about">About Us</a></li>
              <li className="nav-link"><a href="#menu">Menu</a></li>
              <li className="nav-link"><a href="#gallery">Gallery</a></li>
              <li className="nav-link"><a href="#!">Blog</a></li>
              <li className="nav-link"><a href="#!">Careers</a></li>
            </ul>

            <figure className="work-schedule-container">
              <figcaption>
                Monday - Friday
                <br />
                7:00 AM - 8:00 PM
              </figcaption>
              <hr />
              <figcaption>
                Saturday - Sunday
                <br />
                8:00 AM - 9:00 PM
                <hr />
              </figcaption>
              <figcaption className="daily-hour">
                <span className="accent">
                    Happy Hour Daily
                </span>
                  3:00 PM - 6:00 PM
              </figcaption>
              <figcaption>
                Contact Us
                <br />
                190 Vaughn Boulevard, New York City, NY 23340
                <br />
                <a href="tel:(555)-104-3905">
                    (555)-104-3905
                </a>
                <br />
                <a href="mailto:cafeecoffeehouse@company.com">
                    cafeecoffeehouse@company.com
                </a>
              </figcaption>
              <a
                href="#!"
                className="directions-btn"
            >
                Get Directions
            </a>
            </figure>
          </nav>
          <div className="footer-divider" aria-hidden="true" />
          <div className="add-content">
            <small className="rights-reserved-msg">© 2025 Cafee. Made with ❤️ and ☕️</small>
          </div>
        </div>
      </section>
    </footer>
  );
}

export default Footer;