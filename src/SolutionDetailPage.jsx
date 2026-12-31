import React from "react";
import { Link, useParams } from "react-router-dom";
import { solutions } from "./SolutionsPage";
import "./SolutionsPage.css";

export default function SolutionDetailPage() {
  const { solutionId } = useParams();
  const solution = solutions.find((item) => item.id === solutionId);

  if (!solution) {
    return (
      <main className="solution-detail-page">
        <h1>Solution not found</h1>
        <Link to="/solutions">Back to Solutions</Link>
      </main>
    );
  }

  return (
    <main className="solution-detail-page">
      <section className="solution-detail-hero">
        <img src={solution.image} alt={solution.title} />

        <div className="solution-detail-overlay">
          <span className="solutions-kicker">
            AATHIRAN GREEN RESOURCES
          </span>

          <h1>{solution.title}</h1>
          <p>{solution.description}</p>

          {solution.id === "solar-savings" ? (
            <Link to="/#calculator" className="solutions-primary-btn">
              Calculate Your Savings →
            </Link>
          ) : (
            <Link to="/#contact" className="solutions-primary-btn">
              Request a Quote →
            </Link>
          )}
        </div>
      </section>

      <section className="solution-detail-content">
        <span className="solutions-kicker">EXPLORE THE SOLUTION</span>
        <h2>Designed around your energy needs.</h2>

        <p>
          Every property has different electricity requirements.
          Aathiran Green Resources can help you explore suitable solar
          options based on your property, energy usage and installation
          requirements.
        </p>

        <div className="solution-benefits">
          {solution.benefits.map((benefit, index) => (
            <div className="solution-benefit" key={benefit}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{benefit}</p>
            </div>
          ))}
        </div>

        <div className="solution-detail-actions">
          <Link to="/solutions" className="solutions-secondary-btn">
            ← All Solutions
          </Link>

          <Link to="/#contact" className="solutions-primary-btn">
            Get a Quote →
          </Link>
        </div>
      </section>
    </main>
  );
}
