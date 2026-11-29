import { Link } from 'react-router-dom';

function AboutPage() {
    return (
        <section className="about-page">

            <div className="about-split-hero">
                <div className="about-hero-text">
                    <span className="about-badge">ABOUT COOKSHELF</span>
                    <h1>Where Every Recipe Tells a Story.</h1>
                    <p className="about-lead">
                        CookShelf was built to bring warmth, clarity, and inspiration back to home cooking — turning scattered recipes into a curated shelf you love to browse.
                    </p>
                </div>

                <div className="about-hero-media">
                    <img
                        src="/images/AboutImg.jpg"
                        alt="CookShelf culinary space"
                    />
                    <div className="about-floating-pill">
                        <span>9+ Global Cuisines</span>
                    </div>
                </div>
            </div>

            <div className="about-quote-banner">
                <p>
                    “Good food doesn’t need to be complicated — just the right ingredients, clear steps, and a place that inspires you to start.”
                </p>
            </div>

            <div className="about-features-box">
                <div className="about-features-grid">
                    <div className="about-feature-card">
                        <div className="feature-icon-circle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <circle cx="11" cy="11" r="7" />
                                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
                            </svg>
                        </div>
                        <h3>Effortless Discovery</h3>
                        <p>Search dishes instantly or combine multiple cuisine tags and prep-time filters without losing your flow.</p>
                    </div>

                    <div className="about-feature-card">
                        <div className="feature-icon-circle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                            </svg>
                        </div>
                        <h3>Flavors Without Borders</h3>
                        <p>From Jordanian and Palestinian classics to Italian, Japanese, and French favorites — all on one shelf.</p>
                    </div>

                    <div className="about-feature-card">
                        <div className="feature-icon-circle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                            </svg>
                        </div>
                        <h3>Quick-View Recipe Cards</h3>
                        <p>Preview ingredients, ratings, and prep details in a calm, distraction-free overlay card.</p>
                    </div>
                </div>
            </div>

            <div className="about-team-card">
                <div className="about-team-info">
                    <span className="about-project-tag">Web Development Project</span>
                    <h2>Crafted by Tasneem & Sawsan</h2>
                    <p>
                        Designed and developed by <strong>Tasneem Murad</strong> and <strong>Sawsan Ahmad</strong> with a focus on modern React architecture, smooth interactions, and a warm visual identity.
                    </p>
                </div>

                <div className="about-team-members">
                    <div className="team-pill">
                        <span className="team-avatar">TM</span>
                        <div>
                            <strong>Tasneem Murad</strong>
                            <small>Co-Creator & Developer</small>
                        </div>
                    </div>
                    <div className="team-pill">
                        <span className="team-avatar">SA</span>
                        <div>
                            <strong>Sawsan Ahmad</strong>
                            <small>Co-Creator & Developer</small>
                        </div>
                    </div>
                </div>
            </div>

            <div className="about-bottom-cta">
                <h3>Ready to start cooking?</h3>
                <p>Browse our curated collection of recipes and find your next favorite dish.</p>
                <Link to="/" className="about-cta-btn">
                    Explore Recipes →
                </Link>
            </div>
        </section>
    );
}

export default AboutPage;