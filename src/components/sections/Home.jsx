
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  BriefcaseBusiness
} from "lucide-react";


import { profile } from "../../data/profile.js";

export default function Home() {
  return (
    <section className="hero-section page-width" id="home">
      <div className="hero-copy">
        <div className="availability">
          <span className="availability-dot" />
          Open to Work <span className="availability-divider">/</span>{" "}
          Bengaluru, India
        </div>

        <p className="hero-kicker">
          {profile.role} <span>·</span> {profile.secondaryRole}
        </p>

        <h1>
          Hi, I&apos;m <span>Sajon S.</span>
          <strong>Building modern &amp; scalable web applications.</strong>
        </h1>

        <p className="hero-intro">
          I&apos;m a passionate MERN Stack Developer focused on building
          responsive, user-friendly, and full-stack web applications using
          React.js, Node.js, Express.js, and MongoDB.
        </p>

        <div className="hero-actions">
          <a className="button-strong hero-button" href="#portfolio">
            Explore My Work
            <ArrowDownRight aria-hidden="true" />
          </a>

          <a
            className="button-quiet hero-button"
            href={profile.resumePath}
            download
          >
            Download Resume
            <ArrowDown aria-hidden="true" />
          </a>
        </div>

        <div className="hero-socials" aria-label="Social links">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <Github aria-hidden="true" size={16} />
            GitHub
            <ArrowUpRight aria-hidden="true" size={13} />
          </a>

          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <BriefcaseBusiness aria-hidden="true" size={16} />
              LinkedIn
              <ArrowUpRight aria-hidden="true" size={13} />
            </a>
          )}
        </div>
      </div>

      <div className="hero-art" aria-label="Developer profile photo">
        <div className="art-grid" />
        <div className="art-corner art-corner-top" />

        <div className="portrait-frame">
          <img
            className="portrait-image"
            src="/images/profile.png"
            alt="Sajon S — MERN Stack Developer"
            fetchPriority="high"
          />

          <span className="portrait-caption">
            Sajon S. · MERN DEVELOPER
          </span>
        </div>

        <div className="code-float code-float-top">
          <Code2 aria-hidden="true" size={17} />
          <span>build()</span>
          <span className="code-punct">→</span>
        </div>

        <div className="code-float code-float-bottom">
          <span className="code-live-dot" />
          React · Node · MongoDB
        </div>

        
      </div>

      <a className="scroll-cue" href="#about">
        <span>Scroll to explore</span>
        <ArrowDown aria-hidden="true" size={15} />
      </a>
    </section>
  );
}
