import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, CheckCircleIcon } from "@/components/icons";
import { HeroDashboard } from "./hero-dashboard";

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          {/* <span className="eyebrow">School management, connected</span> */}
          <h1 id="hero-title">
            <span className="hero-title-accent">
              Run your whole
              <br />
              school from one
            </span>
            <br />
            <em>calm place.</em>
          </h1>
          <p className="hero-lede">
            One login gives your office, classrooms and families the same
            record — with 24 modules, six role-based dashboards and a parent
            app.
          </p>
          <div className="hero-actions">
            <Link className="button button-3d" href="/contact">
              Book a demo <ArrowUpRightIcon size={17} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <a className="text-link" href="#modules">
              Explore the 24 modules <ArrowRightIcon size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
          <ul className="hero-points">
            <li>
              <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> QR attendance
            </li>
            <li>
              <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> Fees in PKR
            </li>
            <li>
              <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> Parent app
            </li>
          </ul>
        </div>
        <HeroDashboard />
      </div>
      <div className="wrap hero-trust">
        <span>One platform. Every kind of school.</span>
        <ul>
          <li>Schools</li>
          <li>Academies</li>
          <li>Colleges</li>
          <li>Learning centres</li>
          <li>School networks</li>
        </ul>
        <span className="trust-caption">Made for Pakistan</span>
      </div>
    </section>
  );
}
