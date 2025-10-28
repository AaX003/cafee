import "../css/Root.css";
import About from "./About";
import Footer from "./Footer";
import Hero from "./Hero";
import Nav from "./Nav";
import NewsLetterSection from "./Newsletter";
import Testimonials from "./Testimonials";

function Root() {
  return (
    <div className="container">
      <Nav />
      <Hero />
      <About />
      <Testimonials />
      <NewsLetterSection />
      <Footer />
    </div>
  );
}

export default Root;
