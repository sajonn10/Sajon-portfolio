import { ArrowRight, ArrowUpRight, GraduationCap, Layers3 } from "lucide-react";
import { profile } from "../../data/profile.js";
import SectionHeading from "../common/SectionHeading.jsx";
export default function About() {
  return (
    <section className="content-section about-section" id="about">
      <div className="page-width">
        <SectionHeading number="01" eyebrow="A little about me" title="About Me" />
        <div className="about-grid">
          <div className="about-story">
            <p className="about-lead">
              A curious builder, grounded in the fundamentals and ready to grow with a team.
            </p>
            <p>
              I&apos;m a BCA graduate and aspiring MERN Stack Developer with hands-on experience
              building full-stack web applications. I completed six months of MERN Stack development
              training at JSpiders, Bengaluru, strengthening my knowledge of frontend development,
              backend APIs, databases, and deployment.
            </p>
            <p>
              I enjoy solving problems, learning new technologies, and creating practical
              applications with real-world value. My goal is to contribute to a professional
              development team and grow as a Full Stack Developer.
            </p>
            <div className="interest-line">
              <span>INTERESTS</span> Product thinking · Web technologies · Problem solving
            </div>
          </div>
          <div className="about-facts">
            <article className="fact-row">
              <div className="fact-icon">
                <GraduationCap aria-hidden="true" />
              </div>
              <div>
                <span className="fact-label">EDUCATION</span>
                <h3>{profile.education}</h3>
                <p>
                  {profile.college} <span>·</span> {profile.graduation}
                </p>
              </div>
              <ArrowUpRight aria-hidden="true" className="fact-arrow" size={16} />
            </article>
            <article className="fact-row">
              <div className="fact-icon">
                <Layers3 aria-hidden="true" />
              </div>
              <div>
                <span className="fact-label">PROFESSIONAL TRAINING</span>
                <h3>{profile.training}</h3>
                <p>{profile.trainingOrganization}</p>
              </div>
              <ArrowUpRight aria-hidden="true" className="fact-arrow" size={16} />
            </article>
            <article className="objective-note">
              <span className="fact-label">CURRENT OBJECTIVE</span>
              <p>
                {profile.objective} <ArrowRight aria-hidden="true" size={16} />
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
