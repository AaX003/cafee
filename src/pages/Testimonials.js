import "../css/Testimonials.css";
import { Quote } from "lucide-react";
import { Star } from "lucide-react";

function Testimonials() {
  const reviews = [
    {
      icon: <Quote />,
      rating: 5,
      message:
        "Cafee has completely changed my morning routine. The quality and consistency of their coffee is unmatched. Every cup is a masterpiece!",
      author: "Whitney Keaton",
      initials: "WK",
      type: "Regular Customer"
    },
    {
      icon: <Quote />,
      rating: 5,
      message:
        "I've tried countless coffee shops, but Cafee stands out. Their attention to detail and passion for coffee is evident in every sip.",
      author: "Mya Lu",
      initials: "ML",
      type: "Regular Customer"
    },
    {
      icon: <Quote />,
      rating: 5,
      message:
        "The perfect spot for meetings and creative work. Great coffee, amazing atmosphere, and friendly staff. Highly recommend!",
      author: "Susan Jones",
      initials: "SJ",
      type: "Local Business Owner"
    },
    {
        icon: <Quote />,
        rating: 5,
        message:
            "From the moment you walk in, you're greeted with warmth and the rich aroma of freshly brewed coffee. It's become my daily retreat.",
        author: "Andre Bennett",
        initials: "AB",
        type: "Remote Worker"
    },
    {
        icon: <Quote />,
        rating: 5,
        message:
            "Their seasonal drinks are absolutely divine! The baristas know my name and my order — it feels like family.",
        author: "Tiana Ross",
        initials: "TR",
        type: "Regular Customer"
    },
    {
        icon: <Quote />,
        rating: 5,
        message:
            "Stumbled into Cafee while traveling, and it was the highlight of my trip. Cozy vibes, excellent espresso, and even better people.",
        author: "Diego Marquez",
        initials: "DM",
        type: "Tourist"
    },
    {
        icon: <Quote />,
        rating: 5,
        message:
            "I'm a sucker for good branding, but Cafee delivers both style and substance. The interior design, the music, and the coffee — all 10/10.",
        author: "Lena Cho",
        initials: "LC",
        type: "Design Enthusiast"
    },
    {
        icon: <Quote />,
        rating: 5,
        message:
            "Their loyalty program is just the cherry on top. Great rewards, fast service, and unbeatable coffee quality. I’m hooked!",
        author: "Jordan Malik",
        initials: "JM",
        type: "App User"
    },
    {
        icon: <Quote />,
        rating: 5,
        message:
            "Every detail is intentional — from ethically sourced beans to the recycled packaging. Cafee really walks the talk on sustainability.",
        author: "Nadia Farouk",
        initials: "NF",
        type: "Environmentalist"
    }
  ];

  return (
    <div className="container__reviews" id="reviews">
      <section className="hero__reviews">
        <main className="hero">
            <small className="breadcrumb">
                Testimonials
            </small>
            <header className="title__hero">
            <h3 className="title__reviews">
                Coffee Lovers & <span className="accent">Supporters</span>
            </h3>
            <p className="subtitle__reviews">
                Hear from previous customers about how Cafee has increased their love for coffee exponentially.
            </p>
            </header>
        </main>
      </section>

      <section className="showcase__reviews">
        <div
          className="reviews-display"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          aria-live="polite"
        >
          {reviews.map((review, idx) => (
            <article key={idx} className="review-card">
                <span className="review-icon-wrapper">
                    <span className="review-icon" aria-label="Quote Icon">{review.icon}</span>
                </span>
              <span className="review-rating" aria-label={`Rated ${review.rating} out of 5`}>
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="star-icon" />
                ))}
              </span>
              <h4 className="review-quote">“{review.message}”</h4>
              <div className="review-divider" aria-hidden="true" />
              
              <span className="review-logo" aria-label="Author Logo">{review.initials}</span>
              <small className="review-author">{review.author}</small>
              <small className="review-type">{review.type}</small>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Testimonials;