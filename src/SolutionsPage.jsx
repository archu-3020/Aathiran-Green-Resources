import React from "react";
import { Link } from "react-router-dom";
import "./SolutionsPage.css";

export const solutions = [
  {
    id: "residential",
    number: "01",
    title: "Residential Solar",
    subtitle: "Clean energy for your home",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85",
    description:
      "Generate electricity from sunlight and reduce the amount of power you need to purchase from the grid.",
    benefits: [
      "Solar solutions for houses",
      "Potential reduction in EB bills",
      "System sizing based on household usage",
    ],
  },
  {
    id: "commercial",
    number: "02",
    title: "Commercial Solar",
    subtitle: "Smarter energy for businesses",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    description:
      "Explore solar options for offices, shops, commercial buildings and other business properties.",
    benefits: [
      "Solutions for business properties",
      "Designed around electricity demand",
      "Support for long-term energy planning",
    ],
  },
  {
    id: "industrial",
    number: "03",
    title: "Industrial Solar",
    subtitle: "Power for larger operations",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    description:
      "Explore solar installations designed around factory operations, available roof space and industrial energy needs.",
    benefits: [
      "Solutions for industrial facilities",
      "Capacity planning for larger loads",
      "Site-specific system assessment",
    ],
  },
  {
    id: "solar-systems",
    number: "04",
    title: "Solar System Types",
    subtitle: "Choose the right configuration",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=85",
    description:
      "Understand on-grid, off-grid and hybrid solar systems before choosing an option for your property.",
    benefits: [
      "On-grid systems",
      "Off-grid systems with battery storage",
      "Hybrid systems combining grid and storage",
    ],
  },
  {
    id: "solar-savings",
    number: "05",
    title: "Solar Savings Calculator",
    subtitle: "Estimate your potential savings",
    image:
      "/solar-bg.jpg",
    description:
      "Use your monthly electricity consumption and solar-system details to estimate your electricity costs and potential savings.",
    benefits: [
      "Enter monthly units consumed",
      "Estimate solar generation",
      "Compare estimated bills and savings",
    ],
  },
];

function SolutionCard({ solution }) {
  const isCalculator = solution.id === "solar-savings";

  return (
    <article className="solution-card">
      <Link
        to={isCalculator ? "/#calculator" : `/solutions/${solution.id}`}
        className="solution-card-link"
        aria-label={`Explore ${solution.title}`}
      >
        <div className="solution-image-wrap">
          <img
            src={solution.image}
            alt={solution.title}
            className="solution-image"
            loading="lazy"
          />
          <span className="solution-number">{solution.number}</span>
        </div>

        <div className="solution-card-content">
          <span className="solution-eyebrow">{solution.subtitle}</span>
          <h3>{solution.title}</h3>
          <p>{solution.description}</p>

          <span className="solution-link">
            {isCalculator ? "Calculate savings" : "Explore solution"}
            <span aria-hidden="true"> ↗</span>
          </span>
        </div>
      </Link>
    </article>
  );
}

export default function SolutionsPage() {
  return (
    <main className="solutions-page">
      <section className="solutions-hero">
        <div className="solutions-hero-content">
          <span className="solutions-kicker">
            AATHIRAN GREEN RESOURCES
          </span>

          <h1>
            Solar solutions for a{" "}
            <strong>greener future.</strong>
          </h1>

          <p>
            Discover renewable-energy solutions for homes, businesses
            and industries. Find a system that fits your energy needs
            and explore ways to reduce dependence on grid electricity.
          </p>

          <div className="solutions-hero-actions">
            <a href="#all-solutions" className="solutions-primary-btn">
              Explore Solutions <span>→</span>
            </a>

            <Link to="/#contact" className="solutions-secondary-btn">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      <section id="all-solutions" className="solutions-list-section">
        <div className="solutions-section-heading">
          <span className="solutions-kicker">WHAT WE OFFER</span>

          <h2>
            Solutions for <strong>every energy need.</strong>
          </h2>

          <p>
            Explore our services and learn which solar options may suit
            your property, electricity consumption and goals.
          </p>
        </div>

        <div className="solutions-grid">
          {solutions.map((solution) => (
            <SolutionCard key={solution.id} solution={solution} />
          ))}
        </div>
      </section>

      <section className="solutions-cta">
        <div>
          <span className="solutions-kicker">YOUR SOLAR JOURNEY STARTS HERE</span>
          <h2>Let's find the right solar solution for you.</h2>
          <p>
            Tell us about your property and energy needs. Our team can
            help you explore the next steps.
          </p>
        </div>

        <Link to="/#contact" className="solutions-primary-btn">
          Get a Quote <span>→</span>
        </Link>
      </section>
    </main>
  );
}
