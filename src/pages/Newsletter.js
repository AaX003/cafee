import '../css/Newsletter.css';

// SVGS
import { Bell } from 'lucide-react';
import { Gift } from 'lucide-react';
import { Sparkle } from 'lucide-react';
import { Send } from 'lucide-react';

function NewsLetterSection() {
  return (
    <div className="container__newsletter">
      <section className="hero__newsletter">
        <main className="hero">
            <h3 className="breadcrumb">
                Newsletter
            </h3>
            <header className="title__hero">
            <h3 className="title__newsletter">
                Subscribe to <span className="accent">Cafee</span>
            </h3>
            <p className="subtitle__newsletter">
                Subscribe to get exclusive offers, coffee tips, and 
                be the first to know about new blends and seasonal specials. 
                Plus, get 10% off your first order!
            </p>
            </header>
        </main>
        <ul className="stats__newsletter">
          <li className="stat__newsletter">
            <span className="icon__newsletter">
              <Sparkle />
            </span>
            Limited time orders
          </li>
          <li className="stat__newsletter">
            <span className="icon__newsletter">
              <Gift />
            </span>
            Exclusive Offers
          </li>
          <li className="stat__newsletter">
            <span className="icon__newsletter">
              <Bell />
            </span>
            New Releases
          </li>
        </ul>
      </section>
      <section className="input-container">
        <input
          id="nl-email"
          type="email"
          placeholder="Enter your email address"
          required
          autoComplete
        />
        <a 
          type="button"
          href="#!"
          className="subscribe-btn"
        >
          Subscribe <Send />
        </a>
      </section>
      <div className="newsletter-divider" aria-hidden="true"></div>
      <figcaption className="hint__newsletter">
        Join <span className="pink-text">85,000+</span> others! Unsubscribe anytime.
      </figcaption>
    </div>
  );
}

export default NewsLetterSection;
