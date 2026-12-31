import React from "react";
import "./App.css";

function AboutPage() {
  return (
    <div className="inner-page about-page">

      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-container">

          <a href="/" className="brand">
            <div className="brand-logo-text">AGR</div>

            <div className="brand-text">
              <div className="brand-name">AATHIRAN</div>
              <div className="brand-subtitle">GREEN RESOURCES</div>
            </div>
          </a>

          <nav className="nav-links">
            <a href="/">Home</a>
            <a href="/about" className="active">About</a>
            <a href="/#services">Services</a>
            <a href="/#calculator">Calculator</a>
            <a href="/#products">Products</a>
            <a href="/#projects">Projects</a>
            <a href="/#contact">Contact</a>
          </nav>

          <a href="/#contact" className="quote-button">
            Get a Quote <span>→</span>
          </a>

        </div>
      </header>


      {/* ABOUT HERO */}
      <section className="inner-hero">

        <div className="inner-hero-content">

          <div className="section-label">
            <span></span>
            ABOUT AATHIRAN GREEN RESOURCES
            <span></span>
          </div>

          <h1>
            Building a <strong>cleaner energy future.</strong>
          </h1>

          <p>
            Aathiran Green Resources focuses on renewable energy,
            sustainable resource use and practical energy solutions
            for homes, businesses, industries and communities.
          </p>

        </div>

      </section>


      {/* COMPANY */}
      <section className="inner-content">

        <div className="content-block">

          <div className="section-label">
            <span></span>
            WHO WE ARE
            <span></span>
          </div>

          <h2>
            Energy solutions designed for a
            <strong> sustainable tomorrow.</strong>
          </h2>

          <p>
            Aathiran Green Resources is focused on providing practical
            renewable-energy solutions that help customers make better
            use of clean energy.
          </p>

          <p>
            Our approach combines sustainability, innovation and
            practical energy solutions to support residential,
            commercial and industrial requirements.
          </p>

        </div>


        {/* THREE INFORMATION CARDS */}
        <div className="about-detail-grid">

          {/* CARD 1 */}
    <div className="about-detail-card">

        <div className="detail-image">
            <img src="/solar-bg.jpg" alt="Solar Energy" />
        </div>

        <div className="detail-icon">☀</div>

        <h3>Renewable Energy</h3>

        <p>
            Solar and other renewable-energy solutions can help
            customers generate cleaner electricity and reduce
            dependence on conventional grid electricity.
        </p>

    </div>


          <div className="about-detail-card">

            <div className="detail-icon">₹</div>

            <h3>Reduce EB Bills</h3>

            <p>
              A properly designed solar system can generate electricity
              for your property and reduce the amount of electricity
              purchased from the grid, which can lower your EB bill.
            </p>

            <a href="/#calculator" className="detail-link">
              Calculate Your Savings →
            </a>

          </div>


          <div className="about-detail-card">

            <div className="detail-icon">♻</div>

            <h3>Sustainability</h3>

            <p>
              Renewable energy supports cleaner electricity generation
              and can contribute to long-term sustainable energy use.
            </p>

          </div>

        </div>


        {/* WHY SOLAR */}
        <div className="solar-info">

          <div className="solar-info-content">

            <div className="section-label">
              <span></span>
              WHY SOLAR
              <span></span>
            </div>

            <h2>
              Turn sunlight into
              <strong> useful energy.</strong>
            </h2>

            <p>
              Solar panels convert sunlight into electricity that can
              be used by your home or business. When your solar system
              produces electricity that you would otherwise purchase
              from the grid, your electricity consumption from the grid
              can decrease.
            </p>

            <p>
              The actual savings depend on factors such as electricity
              usage, system size, solar generation, tariff structure,
              installation conditions and applicable electricity
              regulations.
            </p>

            <a href="/#calculator" className="primary-button">
              Check Solar Savings <span>→</span>
            </a>

          </div>

        </div>


        {/* BACK BUTTON */}
        <div className="back-home">
          <a href="/" className="secondary-button">
            ← Back to Home
          </a>
        </div>

      </section>


      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-container">

          <div>
            <div className="footer-brand">
              AATHIRAN
            </div>

            <div className="footer-subtitle">
              GREEN RESOURCES
            </div>
          </div>

          <p>
            Sustainability | Innovation | Community
          </p>

          <p>
            © {new Date().getFullYear()} Aathiran Green Resources.
            All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default AboutPage;