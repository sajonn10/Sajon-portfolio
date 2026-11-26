import { useState } from "react";
import { ArrowUpRight, Monitor } from "lucide-react";

import { certificates } from "../../data/certificates.js";
import { projects } from "../../data/projects.js";
import { techStack } from "../../data/techStack.js";
import { profile } from "../../data/profile.js";

import SectionHeading from "../common/SectionHeading.jsx";

// Project artwork fallback
function ProjectArtwork({ visual }) {
  return (
    <div className={`project-artwork artwork-${visual}`} aria-hidden="true">
      <div className="mock-window">
        <div className="mock-topbar">
          <span />
          <span />
          <span />
          <i />
        </div>

        <div className="mock-body">
          <div className="mock-sidebar">
            <b />
            <b />
            <b />
            <b />
          </div>

          <div className="mock-main">
            <div className="mock-title" />

            {visual === "finance" ? (
              <>
                <div className="mock-metric-row">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="mock-chart">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <i key={i} />
                  ))}
                </div>

                <div className="mock-lines">
                  <i />
                  <i />
                  <i />
                </div>
              </>
            ) : visual === "messaging" ? (
              <>
                <div className="mock-chat-row">
                  <i />
                  <span />
                  <b />
                </div>

                <div className="mock-chat-row chat-row-alt">
                  <i />
                  <span />
                  <b />
                </div>

                <div className="mock-chat-row">
                  <i />
                  <span />
                  <b />
                </div>

                <div className="mock-message-bar" />
              </>
            ) : (
              <>
                <div className="mock-product-row">
                  <i />
                  <i />
                  <i />
                </div>

                <div className="mock-lines">
                  <i />
                  <i />
                  <i />
                </div>

                <div className="mock-product-row product-row-small">
                  <i />
                  <i />
                  <i />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <span className="artwork-label">
        {visual === "finance"
          ? "FINANCE / DASHBOARD"
          : visual === "messaging"
            ? "COMMUNICATION / LIVE"
            : "COMMERCE / PLATFORM"}
      </span>
    </div>
  );
}

// Project card
function ProjectCard({ project }) {
  const ProjectMedia = project.demo ? "a" : "div";

  const mediaProps = project.demo
    ? {
        href: project.demo,
        target: "_blank",
        rel: "noreferrer",
        "aria-label": `View live project: ${project.name}`,
      }
    : {};

  return (
    <article className="project-card">
      <ProjectMedia className="project-media" {...mediaProps}>
        {project.image ? (
          <img
            className="project-image"
            src={project.image}
            alt={`${project.name} project screenshot`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <ProjectArtwork visual={project.visual} />
        )}

        <span className="project-overlay">
          {project.demo ? (
            <>
              View Live Project
              <ArrowUpRight aria-hidden="true" size={15} />
            </>
          ) : (
            "Live link coming soon"
          )}
        </span>
      </ProjectMedia>

      <div className="project-card-body">
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
      </div>
    </article>
  );
}

// Certificate card
function CertificateCard({ certificate, index }) {
  const CertificateMedia = certificate.image ? "a" : "div";

  const mediaProps = certificate.image
    ? {
        href: certificate.image,
        target: "_blank",
        rel: "noreferrer",
        "aria-label": `View certificate: ${certificate.title}`,
      }
    : {};

  return (
    <article className="certificate-card">
      <CertificateMedia className="certificate-media" {...mediaProps}>
        {certificate.image ? (
          <img
            alt={`${certificate.title} certificate`}
            className="certificate-image"
            loading="lazy"
            decoding="async"
            src={certificate.image}
          />
        ) : (
          <div
            className="certificate-placeholder"
            aria-label="Certificate image not added"
          >
            <div className="certificate-outline">
              <span>IS</span>
              <div className="certificate-rule" />
              <small>CERTIFICATE</small>
              <i />
            </div>

            <span className="certificate-image-note">
              CERTIFICATE IMAGE TO ADD
            </span>
          </div>
        )}

        {certificate.image && (
          <span className="certificate-overlay">
            View Certificate
            <ArrowUpRight aria-hidden="true" size={15} />
          </span>
        )}
      </CertificateMedia>

      <div className="certificate-info">
        <span className="certificate-index">0{index + 1} / CERTIFICATE</span>

        <h3>{certificate.title}</h3>
        <p>{certificate.organization}</p>
      </div>
    </article>
  );
}

// Tech stack
function TechStack() {
  return (
    <div className="tech-grid">
      {techStack.map(({ name, icon }) => (
        <div className="tech-item" key={name}>
          <img
            src={icon}
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            loading="lazy"
            decoding="async"
          />
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}

// Main Portfolio
export default function Portfolio() {
  const [tab, setTab] = useState("Projects");

  const tabs = ["Projects", "Certificates", "Tech stack"];

  return (
    <section className="content-section portfolio-section" id="portfolio">
      <div className="page-width">
        <SectionHeading
          number="02"
          eyebrow="Selected work & capabilities"
          title="Portfolio"
          description="A few things I’ve built, the learning behind them, and the tools I use to bring ideas to life."
        />

        <div
          className="portfolio-tabs"
          role="tablist"
          aria-label="Portfolio content"
        >
          {tabs.map((item) => (
            <button
              key={item}
              id={`tab-${item.replaceAll(" ", "-")}`}
              className={`portfolio-tab${
                tab === item ? " portfolio-tab-active" : ""
              }`}
              aria-selected={tab === item}
              onClick={() => setTab(item)}
              role="tab"
              type="button"
            >
              {item}

              <span>
                {item === "Projects"
                  ? String(projects.length).padStart(2, "0")
                  : item === "Certificates"
                    ? String(certificates.length).padStart(2, "0")
                    : String(techStack.length).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>

        <div
          className="portfolio-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab.replaceAll(" ", "-")}`}
        >
          {tab === "Projects" && (
            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          )}

          {tab === "Certificates" && (
            <div className="certificates-grid">
              {certificates.map((certificate, index) => (
                <CertificateCard
                  key={certificate.title}
                  certificate={certificate}
                  index={index}
                />
              ))}
            </div>
          )}

          {tab === "Tech stack" && <TechStack />}
        </div>

        <div className="portfolio-footnote">
          <span>
            <Monitor aria-hidden="true" size={15} />
            Built with curiosity and care
          </span>

          <span>
            Explore the source on{" "}
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight aria-hidden="true" size={13} />
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}
