import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AboutPage from "./AboutPage";
import "./App.css";
import SolutionsPage from "./SolutionsPage";
import SolutionDetailPage from "./SolutionDetailPage";
function calculateTNEBDomesticBill(units) {
  units = Math.max(0, Number(units) || 0);

  /*
    Tamil Nadu LT-IA domestic energy-charge slabs.

    1 - 100       : Free
    101 - 200     : ₹2.35/unit
    201 - 400     : ₹4.70/unit
    401 - 500     : ₹6.30/unit
    501 - 600     : ₹8.40/unit
    601 - 800     : ₹9.45/unit
    801 - 1000    : ₹10.50/unit
    Above 1000    : ₹11.55/unit

    The calculator uses the domestic billing slab progressively.
  */

  let remaining = units;
  let bill = 0;

  // First 100 units are free
  const freeUnits = Math.min(remaining, 100);
  remaining -= freeUnits;

  // 101 - 200
  if (remaining > 0) {
    const slab = Math.min(remaining, 100);
    bill += slab * 2.35;
    remaining -= slab;
  }

  // 201 - 400
  if (remaining > 0) {
    const slab = Math.min(remaining, 200);
    bill += slab * 4.70;
    remaining -= slab;
  }

  // 401 - 500
  if (remaining > 0) {
    const slab = Math.min(remaining, 100);
    bill += slab * 6.30;
    remaining -= slab;
  }

  // 501 - 600
  if (remaining > 0) {
    const slab = Math.min(remaining, 100);
    bill += slab * 8.40;
    remaining -= slab;
  }

  // 601 - 800
  if (remaining > 0) {
    const slab = Math.min(remaining, 200);
    bill += slab * 9.45;
    remaining -= slab;
  }

  // 801 - 1000
  if (remaining > 0) {
    const slab = Math.min(remaining, 200);
    bill += slab * 10.50;
    remaining -= slab;
  }

  // Above 1000
  if (remaining > 0) {
    bill += remaining * 11.55;
  }

  return bill;
}

function App() {
  const [activeAlbum, setActiveAlbum] = React.useState(null);
const [activePhotoIndex, setActivePhotoIndex] = React.useState(0);


const projectAlbums = [
  {
    id: 1,
    title: "Project 01",
    subtitle: "Rooftop Solar Installation",
    cover: "/project-1-01.png",
    images: [
      "/project-1-01.png",
      "/project-1-02.png",
      "/project-1-03.png",
      "/project-1-04.png",
    ],
  },
  {
    id: 2,
    title: "Project 02",
    subtitle: "Commercial Rooftop Solar",
    cover: "/project-1-05.png",
    images: [
      "/project-1-05.png",
    ],
  },
  {
    id: 3,
    title: "Project 03",
    subtitle: "Solar Installation",
    cover: "/project-1-06.png",
    images: [
      "/project-1-06.png",
    ],
  },
];


const openAlbum = (album) => {
  setActiveAlbum(album);
  setActivePhotoIndex(0);
};

const closeAlbum = () => {
  setActiveAlbum(null);
};

const nextPhoto = () => {
  setActivePhotoIndex((index) =>
    (index + 1) % activeAlbum.images.length
  );
};

const previousPhoto = () => {
  setActivePhotoIndex((index) =>
    (index - 1 + activeAlbum.images.length) %
    activeAlbum.images.length
  );
};
  const [units, setUnits] = useState(300);
  const [solarSize, setSolarSize] = useState(2);

  // Approximate solar generation:
  // 1 kW solar ≈ 120 units/month for this estimator.
  const solarGeneration = Math.max(0, Number(solarSize) || 0) * 120;

  const monthlyUnits = Math.max(0, Number(units) || 0);

  const remainingUnits = Math.max(
    0,
    monthlyUnits - solarGeneration
  );

  /*
    Tamil Nadu domestic billing is generally bi-monthly.
    We calculate the slab bill for two months and divide by 2
    to display a monthly equivalent.
  */
  const ebBeforeMonthly =
    calculateTNEBDomesticBill(monthlyUnits * 2) / 2;

  const ebAfterMonthly =
    calculateTNEBDomesticBill(remainingUnits * 2) / 2;

  const monthlySavings = Math.max(
    0,
    ebBeforeMonthly - ebAfterMonthly
  );

  const annualSavings = monthlySavings * 12;

  const solarOffset =
    monthlyUnits > 0
      ? Math.min(100, (solarGeneration / monthlyUnits) * 100)
      : 0;

  const calculate = () => {
    // State already updates live.
    // This function exists for the button interaction.
    window.scrollTo({
      top: document.getElementById("calculator").offsetTop - 80,
      behavior: "smooth",
    });
  };

  const money = (value) =>
    `₹${Math.round(value).toLocaleString("en-IN")}`;

  return (
    <div className="website">

      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <div className="nav-container">

          <a href="#home" className="brand">
            <div className="brand-mark">
              AGR
            </div>

            <div className="brand-text">
              <div className="brand-name">
                AATHIRAN
              </div>

              <div className="brand-subtitle">
                GREEN RESOURCES
              </div>
            </div>
          </a>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="/about">About</a>
            <a href="#services">Services</a>
            <a href="#calculator">Calculator</a>
            <a href="#quote">Get a Quote</a>
            <a href="#products">Products</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
            <a href="/solutions">Solutions</a>
          </nav>

          <a href="#contact" className="quote-button">
            Get a Quote <span>→</span>
          </a>

        </div>
      </header>


      {/* ================= HERO ================= */}
      <main>

        <section id="home" className="hero">

          <div className="hero-overlay"></div>

          <div className="hero-container">

            <div className="hero-content">

              <div className="eyebrow">
                <span></span>
                SUSTAINABILITY&nbsp; | &nbsp;INNOVATION&nbsp; | &nbsp;COMMUNITY
              </div>

              <h1>
                Powering a
                <strong>Greener Future.</strong>
              </h1>

              <p className="hero-description">
                Aathiran Green Resources provides renewable energy
                and sustainable energy solutions for houses,
                businesses, industries and communities.
              </p>

              <div className="hero-buttons">

                <a
                  href="#services"
                  className="primary-button"
                >
                  Explore Services <span>→</span>
                </a>

                <a
                  href="#contact"
                  className="secondary-button"
                >
                  Contact Us
                </a>

              </div>


              <div className="hero-features">

                <div className="feature">
                  <div className="feature-icon">☀</div>

                  <div>
                    <h3>Solar</h3>
                    <p>Clean Energy</p>
                  </div>
                </div>

                <div className="feature-divider"></div>

                <div className="feature">
                  <div className="feature-icon">⌂</div>

                  <div>
                    <h3>Homes</h3>
                    <p>Energy Solutions</p>
                  </div>
                </div>

                <div className="feature-divider"></div>

                <div className="feature">
                  <div className="feature-icon">▥</div>

                  <div>
                    <h3>Industry</h3>
                    <p>Sustainable Power</p>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </section>
        



        {/* ================= ABOUT ================= */}
        {/* ================= ABOUT SECTION ================= */}
<section id="about" className="about-section">

  <div className="section-label">
    <span></span>
    ABOUT AATHIRAN
    <span></span>
  </div>

  <h2>
    Building a <strong>cleaner energy</strong> future.
  </h2>

  <p className="about-intro">
    Aathiran Green Resources is focused on renewable energy,
    sustainable resource use and practical energy solutions for
    homes, businesses, industries and communities.
  </p>

  {/* ================= ABOUT CLICKABLE CARDS ================= */}
  <div className="about-cards">

    <a href="#who-we-are" className="about-card clickable-card">
      <div className="card-icon">🌱</div>

      <h3>Who We Are</h3>

      <p>
        Learn more about Aathiran Green Resources, our purpose
        and our commitment to sustainable energy.
      </p>

      <span className="card-link">
        Learn More →
      </span>
    </a>


    <a href="#why-solar" className="about-card clickable-card">
      <div className="card-icon">☀️</div>

      <h3>Why Solar?</h3>

      <p>
        Understand how solar energy can reduce dependence on
        grid electricity and help reduce EB electricity bills.
      </p>

      <span className="card-link">
        Why Solar? →
      </span>
    </a>


    <a href="#our-approach" className="about-card clickable-card">
      <div className="card-icon">⚡</div>

      <h3>Our Approach</h3>

      <p>
        From understanding your energy requirements to selecting
        the right solution, we focus on practical energy planning.
      </p>

      <span className="card-link">
        Our Approach →
      </span>
    </a>


    <a href="#our-mission" className="about-card clickable-card">
      <div className="card-icon">🌍</div>

      <h3>Our Mission</h3>

      <p>
        Supporting a cleaner and more sustainable future through
        renewable energy and responsible resource use.
      </p>

      <span className="card-link">
        Our Mission →
      </span>
    </a>

  </div>


  {/* ================= ABOUT DETAILS ================= */}

  <div className="about-details">


    {/* WHO WE ARE */}
    <div id="who-we-are" className="about-detail-card">

      <div className="detail-number">01</div>

      <div>
        <h3>Who We Are</h3>

        <p>
          Aathiran Green Resources is a renewable energy and
          sustainable energy solutions company serving
          residential, commercial and industrial requirements.
        </p>

        <p>
          We focus on practical energy solutions that help
          customers make better use of renewable energy while
          moving towards a cleaner and more sustainable future.
        </p>
      </div>

    </div>


    {/* WHY SOLAR */}
    <div id="why-solar" className="about-detail-card">

      <div className="detail-number">02</div>

      <div>
        <h3>Why Solar Energy?</h3>

        <p>
          Solar panels convert sunlight into electricity that can
          be used to power homes, businesses and other facilities.
        </p>

        <p>
          By generating part of your electricity from solar energy,
          you can reduce the amount of electricity you need to
          purchase from the grid. This can help reduce your
          monthly EB electricity bill.
        </p>

        <div className="solar-benefits">

          <div>
            <strong>☀️ Clean Energy</strong>
            <span>Generate electricity from sunlight.</span>
          </div>

          <div>
            <strong>💰 Lower EB Dependence</strong>
            <span>Reduce dependence on grid electricity.</span>
          </div>

          <div>
            <strong>📉 Potential Bill Savings</strong>
            <span>
              Solar generation can reduce electricity purchased
              from the grid.
            </span>
          </div>

        </div>

        <p className="small-note">
          Actual savings depend on your electricity consumption,
          solar system size, generation, tariff, applicable
          regulations and other factors.
        </p>

      </div>

    </div>


    {/* OUR APPROACH */}
    <div id="our-approach" className="about-detail-card">

      <div className="detail-number">03</div>

      <div>
        <h3>Our Approach</h3>

        <p>
          We begin by understanding the customer's energy
          requirements and usage patterns.
        </p>

        <div className="approach-steps">

          <div>
            <span>01</span>
            <strong>Understand</strong>
            <p>Study your energy requirements.</p>
          </div>

          <div>
            <span>02</span>
            <strong>Plan</strong>
            <p>Identify a suitable renewable energy solution.</p>
          </div>

          <div>
            <span>03</span>
            <strong>Implement</strong>
            <p>Move forward with the selected solution.</p>
          </div>

          <div>
            <span>04</span>
            <strong>Support</strong>
            <p>Provide ongoing assistance for your system.</p>
          </div>

        </div>

      </div>

    </div>


    {/* OUR MISSION */}
    <div id="our-mission" className="about-detail-card">

      <div className="detail-number">04</div>

      <div>
        <h3>Our Mission</h3>

        <p>
          Our mission is to make renewable energy solutions more
          accessible and practical for homes, businesses,
          industries and communities.
        </p>

        <p>
          We believe that responsible energy use, innovation and
          renewable power can contribute to a cleaner and more
          sustainable future.
        </p>

      </div>

    </div>

  </div>

</section>


        {/* ================= SERVICES ================= */}
        <section id="services" className="services-section">

          <div className="section-label">
            <span></span>
            OUR SERVICES
            <span></span>
          </div>

          <h2>
            Energy solutions for <strong>every need.</strong>
          </h2>

          <div className="service-grid">

            <div className="service-card">
              <div className="service-number">01</div>

              <h3>Solar Energy</h3>

              <p>
                Solar power solutions for cleaner and more
                efficient electricity generation.
              </p>
            </div>

            <div className="service-card">
              <div className="service-number">02</div>

              <h3>Residential Solutions</h3>

              <p>
                Sustainable energy solutions for houses and
                residential properties.
              </p>
            </div>

            <div className="service-card">
              <div className="service-number">03</div>

              <h3>Industrial Solutions</h3>

              <p>
                Renewable energy solutions for industries and
                large-scale energy requirements.
              </p>
            </div>

          </div>

        </section>


        {/* ================= CALCULATOR ================= */}
        <section id="calculator" className="calculator-section">

          <div className="section-label">
            <span></span>
            SOLAR SAVINGS CALCULATOR
            <span></span>
          </div>

          <h2>
            Calculate your <strong>solar savings.</strong>
          </h2>

          <p className="section-description">
            Enter your electricity usage and proposed solar
            system size to estimate your electricity savings.
          </p>


          <div className="calculator-box">

            {/* LEFT SIDE */}
            <div className="calculator-inputs">

              <h3>Your Electricity Usage</h3>

              <div className="input-group">

                <label>
                  Monthly Electricity Consumption
                </label>

                <div className="input-wrapper">

                  <input
                    type="number"
                    min="0"
                    value={units}
                    onChange={(e) =>
                      setUnits(e.target.value)
                    }
                  />

                  <span>Units</span>

                </div>

              </div>


              <div className="input-group">

                <label>
                  Solar System Size
                </label>

                <div className="input-wrapper">

                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={solarSize}
                    onChange={(e) =>
                      setSolarSize(e.target.value)
                    }
                  />

                  <span>kW</span>

                </div>

              </div>


              <div className="input-group">

                <label>
                  Estimated Monthly Solar Generation
                </label>

                <div className="input-wrapper calculated-input">

                  <input
                    type="number"
                    value={Math.round(solarGeneration)}
                    readOnly
                  />

                  <span>Units</span>

                </div>

              </div>


              <div className="calculator-note">

                <strong>How the estimate works:</strong>

                <p>
                  Solar generation is estimated at approximately
                  120 units per month for every 1 kW of installed
                  solar capacity. Actual generation varies with
                  location, sunlight, system design, orientation,
                  weather and other factors.
                </p>

              </div>


              <button
                className="calculate-button"
                onClick={calculate}
              >
                Calculate My Savings
                <span>→</span>
              </button>

            </div>


            {/* RIGHT SIDE */}
            <div className="calculator-results">

              <h3>Estimated Results</h3>


              <div className="result-grid">

                <div className="result-card">

                  <span>
                    Estimated EB Before Solar
                  </span>

                  <strong>
                    {money(ebBeforeMonthly)}
                  </strong>

                  <small>
                    Monthly equivalent
                  </small>

                </div>


                <div className="result-card">

                  <span>
                    Estimated EB After Solar
                  </span>

                  <strong className="green-result">
                    {money(ebAfterMonthly)}
                  </strong>

                  <small>
                    Monthly equivalent
                  </small>

                </div>


                <div className="result-card">

                  <span>
                    Estimated Monthly Savings
                  </span>

                  <strong className="green-result">
                    {money(monthlySavings)}
                  </strong>

                  <small>
                    Estimated saving
                  </small>

                </div>


                <div className="result-card">

                  <span>
                    Estimated Annual Savings
                  </span>

                  <strong className="green-result">
                    {money(annualSavings)}
                  </strong>

                  <small>
                    Based on 12 months
                  </small>

                </div>

              </div>


              <div className="offset-card">

                <div className="offset-header">

                  <div>
                    <span>Solar Offset</span>

                    <strong>
                      {Math.round(solarOffset)}%
                    </strong>
                  </div>

                  <div className="remaining">

                    <span>Remaining Usage</span>

                    <strong>
                      {Math.round(remainingUnits)} Units
                    </strong>

                  </div>

                </div>


                <div className="progress-bar">

                  <div
                    style={{
                      width: `${Math.min(
                        100,
                        solarOffset
                      )}%`,
                    }}
                  ></div>

                </div>

                <p>
                  Estimated portion of monthly electricity
                  consumption covered by solar generation.
                </p>

              </div>


              <div className="calculator-summary">

                <div>
                  <span>Monthly Usage</span>
                  <strong>{Math.round(monthlyUnits)} Units</strong>
                </div>

                <div>
                  <span>Solar Generation</span>
                  <strong>
                    {Math.round(solarGeneration)} Units
                  </strong>
                </div>

                <div>
                  <span>Remaining Grid Usage</span>
                  <strong>
                    {Math.round(remainingUnits)} Units
                  </strong>
                </div>

              </div>

            </div>

          </div>


          <p className="calculator-disclaimer">
            This calculator provides an indicative estimate using
            Tamil Nadu domestic tariff slab rates and an assumed
            solar generation value. Actual EB bills and solar
            savings can vary because of billing periods, applicable
            charges, metering/net-metering arrangements, subsidies,
            export/import settlement and tariff revisions.
          </p>

        </section>


        {/* ================= PRODUCTS ================= */}
        <section id="products" className="products-section">

          <div className="section-label">
            <span></span>
            PRODUCTS
            <span></span>
          </div>

          <h2>
            Powering your future with
            <strong> clean technology.</strong>
          </h2>

          <p>
            Explore renewable energy and sustainable technology
            solutions designed for homes, businesses and industries.
          </p>

          <div className="product-grid">

            <div className="product-card">
              <span>01</span>
              <h3>Solar Panels</h3>
              <p>
                Efficient solar power generation solutions.
              </p>
            </div>

            <div className="product-card">
              <span>02</span>
              <h3>Solar Systems</h3>
              <p>
                Complete solar solutions for residential
                applications.
              </p>
            </div>

            <div className="product-card">
              <span>03</span>
              <h3>Energy Solutions</h3>
              <p>
                Sustainable energy solutions for modern
                requirements.
              </p>
            </div>

          </div>

        </section>
        {/* ================= GET A QUOTE ================= */}
<section id="quote" className="quote-section">

  <div className="section-label">
    <span></span>
    GET A QUOTE
    <span></span>
  </div>

  <h2>
    Let's plan your <strong>solar solution.</strong>
  </h2>

  <p className="section-description">
    Tell us about your energy requirements and our team
    will get back to you with a suitable solution.
  </p>

  <div className="quote-form-container">

    <form
      className="quote-form"
      onSubmit={async (e) => {

        e.preventDefault();

        const form = e.target;

        const formData = {
          name: form.name.value,
          phone: form.phone.value,
          email: form.email.value,
          service: form.service.value,
          units: form.units.value,
          solarSize: form.solarSize.value,
          message: form.message.value
        };

        try {

          const response = await fetch(
            "http://localhost:5000/api/quote",
            {
              method: "POST",

              headers: {
                "Content-Type": "application/json"
              },

              body: JSON.stringify(formData)
            }
          );

          const data = await response.json();

          if (data.success) {

            alert(
              "Thank you! Your quote request has been submitted."
            );

            form.reset();

          } else {

            alert(
              data.message ||
              "Unable to submit your request."
            );

          }

        } catch (error) {

          console.error(error);

          alert(
            "Unable to connect to the server. Please try again."
          );

        }

      }}
    >

      {/* NAME */}
      <div className="form-group">

        <label htmlFor="name">
          Full Name *
        </label>

        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          required
        />

      </div>


      {/* PHONE */}
      <div className="form-group">

        <label htmlFor="phone">
          Phone Number *
        </label>

        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="Enter your phone number"
          pattern="[0-9]{10}"
          maxLength="10"
          required
        />

      </div>


      {/* EMAIL */}
      <div className="form-group">

        <label htmlFor="email">
          Email Address *
        </label>

        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          required
        />

      </div>


      {/* SERVICE */}
      <div className="form-group">

        <label htmlFor="service">
          Service Required
        </label>

        <select
          id="service"
          name="service"
          defaultValue=""
        >

          <option value="" disabled>
            Select a service
          </option>

          <option value="Residential Solar">
            Residential Solar
          </option>

          <option value="Commercial Solar">
            Commercial Solar
          </option>

          <option value="Industrial Solar">
            Industrial Solar
          </option>

          <option value="Solar Consultation">
            Solar Consultation
          </option>

          <option value="Other">
            Other
          </option>

        </select>

      </div>


      {/* UNITS */}
      <div className="form-group">

        <label htmlFor="units">
          Monthly EB Consumption
        </label>

        <div className="form-input-unit">

          <input
            id="units"
            name="units"
            type="number"
            min="0"
            placeholder="Example: 300"
          />

          <span>Units</span>

        </div>

      </div>


      {/* SOLAR SIZE */}
      <div className="form-group">

        <label htmlFor="solarSize">
          Proposed Solar System
        </label>

        <div className="form-input-unit">

          <input
            id="solarSize"
            name="solarSize"
            type="number"
            min="0"
            step="0.1"
            placeholder="Example: 2"
          />

          <span>kW</span>

        </div>

      </div>


      {/* MESSAGE */}
      <div className="form-group form-full">

        <label htmlFor="message">
          Requirements / Message
        </label>

        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Tell us about your requirements..."
        ></textarea>

      </div>


      {/* SUBMIT */}
      <div className="form-submit form-full">

        <button
          type="submit"
          className="quote-submit-button"
        >
          Request a Quote
          <span>→</span>
        </button>

      </div>

    </form>

  </div>

</section>

        {/* ================= PROJECTS ================= */}
        <section id="projects" className="projects-section">

          <div className="section-label">
            <span></span>
            PROJECTS
            <span></span>
          </div>

          <h2>
            Building a more
            <strong> sustainable tomorrow.</strong>
          </h2>

          <p>
            Our focus is on practical renewable energy projects
            that create long-term value for customers and
            communities.
          </p>

<div className="project-gallery-grid">
  {projectAlbums.map((project) => (
    <div className="project-album-card" key={project.id}>
      <div className="project-album-image">
        <img
          src={project.cover}
          alt={project.subtitle}
        />

        <span className="project-photo-count">
          {project.images.length} Photos
        </span>
      </div>

      <div className="project-album-info">
        <span className="project-number">
          {project.title}
        </span>

        <h3>{project.subtitle}</h3>

        <button
          className="project-album-button"
          onClick={() => openAlbum(project)}
        >
          View Album <span>↗</span>
        </button>
      </div>
    </div>
  ))}
</div>

{activeAlbum && (
  <div
    className="project-lightbox"
    onClick={closeAlbum}
  >
    <div
      className="project-lightbox-content"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="project-lightbox-close"
        onClick={closeAlbum}
        aria-label="Close album"
      >
        ×
      </button>

      <div className="lightbox-heading">
        <span>{activeAlbum.title}</span>
        <h3>{activeAlbum.subtitle}</h3>
      </div>

      <div className="lightbox-image-container">
        <img
          src={activeAlbum.images[activePhotoIndex]}
          alt={`${activeAlbum.subtitle} photo ${activePhotoIndex + 1}`}
        />
      </div>

      <div className="lightbox-controls">
        <button onClick={previousPhoto}>
          ← Previous
        </button>

        <span>
          {activePhotoIndex + 1} / {activeAlbum.images.length}
        </span>

        <button onClick={nextPhoto}>
          Next →
        </button>
      </div>
    </div>
  </div>
)}


        </section>


                {/* ================= CONTACT ================= */}
        <section id="contact" className="contact-section">

          <div className="section-label">
            <span></span>
            CONTACT US
            <span></span>
          </div>

          <h2>
            Let's build a <strong>greener future.</strong>
          </h2>

          <p className="contact-intro">
            Have a question, need a quotation, or want to explore renewable
            energy solutions? Get in touch with Aathiran Green Resources.
          </p>

          <div className="contact-cards">

            {/* LOCATION */}
            <div className="contact-card">
              <div className="contact-icon">📍</div>

              <h3>Our Location</h3>

              <p>
                Door No: 101, Sakthi Garden Phase 2,
                Seneerkuppam, Poonamallee,
                Chennai - 600056,
                Tamil Nadu, India.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Door+No+101+Sakthi+Garden+Phase+2+Seneerkuppam+Poonamallee+Chennai+600056"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                View on Maps →
              </a>
            </div>

            {/* PHONE */}
            <div className="contact-card">
              <div className="contact-icon">📞</div>

              <h3>Call Us</h3>

              <p>
                Speak directly with our team for enquiries,
                quotations and renewable energy solutions.
              </p>

              <a
                href="tel:+919384003661"
                className="contact-card-link"
              >
                +91 93840 3661 →
              </a>
            </div>

            {/* WHATSAPP */}
            <div className="contact-card">
              <div className="contact-icon">💬</div>

              <h3>WhatsApp</h3>

              <p>
                Chat with our team on WhatsApp for quick
                enquiries, quotations and project discussions.
              </p>

              <a
                href="https://wa.me/917397337304"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                +91 73973 37304 →
              </a>
            </div>

            {/* EMAIL */}
            <div className="contact-card">
              <div className="contact-icon">✉️</div>

              <h3>Email Us</h3>

              <p>
                Send us your requirements and our team will
                get back to you with the required information.
              </p>

              <a
                href="mailto:Email: aathirangreenresource@gmail.com"
                className="contact-card-link"
              >
                aathirangreenresource@gmail.com →
              </a>
            </div>

          </div>

        </section>

      </main>


      {/* ================= FOOTER ================= */}
      <footer className="footer">

        <div className="footer-container">

          <div>
            <div className="footer-brand">AATHIRAN</div>
            <div className="footer-subtitle">GREEN RESOURCES</div>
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

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<App />} />

        <Route path="/about" element={<AboutPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
<Route path="/solutions/:solutionId" element={<SolutionDetailPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;