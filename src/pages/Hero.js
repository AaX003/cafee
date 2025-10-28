import "../css/Hero.css";

function Hero() {
    return (
        <div className="container__hero">
            <div className="img-wrapper"></div>
            <section className="hero__section">
                <main className="hero">
                    <header className="title__hero">
                        <h1 className="title">
                            Crafted Coffee,
                            <span className="accent">
                                Perfect Moments
                            </span>
                        </h1>
                        <p className="subtitle">
                            Experience the finest hand-selected beans,
                            expertly roasted and brewed to perfection.
                            Every cup tells a story of passion, quality, and dedication
                        </p>
                    </header>
                    <div className="cta-wrapper">
                        <button
                            className="explore-menu-btn"
                            type="button"
                        >
                            Explore Menu
                        </button>
                        <button 
                            className="our-story-btn"
                            type="button"
                        >
                            Our Story
                        </button>
                    </div>
                </main>
            </section>
        </div>
    );
}

export default Hero