import { useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, Check, Github, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { profile } from "../../data/profile.js";
import SectionHeading from "../common/SectionHeading.jsx";
const emptyFields = { name: "", email: "", subject: "", message: "" };
export default function Contact() {
  const [fields, setFields] = useState(emptyFields);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  function handleSubmit(event) {
    event.preventDefault();
    const isValid = fields.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) && fields.subject.trim() && fields.message.trim().length >= 10;
    if (!isValid) {
      setErrors({
        name: fields.name.trim() ? "" : "Please enter your name.",
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) ? "" : "Enter a valid email address.",
        subject: fields.subject.trim() ? "" : "Please add a subject.",
        message: fields.message.trim().length >= 10 ? "" : "Enter at least 10 characters.",
      });
      setFeedback("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    if (!profile.email) {
      setFeedback(
        "Your message is ready. Add your email address in src/data/profile.js to enable sending.",
      );
      return;
    }
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(`From: ${fields.name} (${fields.email})\n\n${fields.message}`)}`;
    window.location.href = mailto;
    setFeedback("Your email app is opening with your message ready to send.");
  }
  function updateField(field, value) {
    setFields((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    if (feedback) setFeedback("");
  }
  return (
    <section className="content-section contact-section" id="contact">
      <div className="page-width">
        <SectionHeading
          number="03"
          eyebrow="Start a conversation"
          title="Let’s build something great together."
          description="I’m currently looking for opportunities as a Fresher MERN Stack Developer. Feel free to reach out about roles, collaborations, or a professional discussion."
        />
        <div className="contact-grid">
          <div className="contact-details">
            <p className="contact-aside">Good work begins with a good conversation.</p>
            <a
              className="contact-detail-link"
              href={profile.email ? `mailto:${profile.email}` : "#contact-form"}
            >
              <span className="contact-detail-icon">
                <Mail aria-hidden="true" />
              </span>
              <span>
                <small>EMAIL</small>
                <strong>{profile.email || "Email address to be added"}</strong>
              </span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a
              className="contact-detail-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-detail-icon">
                <Github aria-hidden="true" />
              </span>
              <span>
                <small>GITHUB</small>
                <strong>github.com/sajonn10</strong>
              </span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            {profile.linkedin ? (
              <a
                className="contact-detail-link"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-detail-icon">
                  <BriefcaseBusiness aria-hidden="true" />
                </span>
                <span>
                  <small>LINKEDIN</small>
                  <strong>Connect with me</strong>
                </span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            ) : null}
            <div className="contact-detail-link contact-location">
              <span className="contact-detail-icon">
                <MapPin aria-hidden="true" />
              </span>
              <span>
                <small>LOCATION</small>
                <strong>{profile.location}</strong>
              </span>
            </div>
          </div>
          <form className="contact-form" id="contact-form" noValidate onSubmit={handleSubmit}>
            <div className="form-row">
              <label className="form-field">
                <span>Name</span>
                <input
                  autoComplete="name"
                  maxLength={100}
                  name="name"
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Your name"
                  value={fields.name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name ? (
                  <small className="field-error" id="name-error">
                    {errors.name}
                  </small>
                ) : null}
              </label>
              <label className="form-field">
                <span>Email</span>
                <input
                  autoComplete="email"
                  maxLength={254}
                  name="email"
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="you@example.com"
                  type="email"
                  value={fields.email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email ? (
                  <small className="field-error" id="email-error">
                    {errors.email}
                  </small>
                ) : null}
              </label>
            </div>
            <label className="form-field">
              <span>Subject</span>
              <input
                maxLength={150}
                name="subject"
                onChange={(event) => updateField("subject", event.target.value)}
                placeholder="What would you like to discuss?"
                value={fields.subject}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "subject-error" : undefined}
              />
              {errors.subject ? (
                <small className="field-error" id="subject-error">
                  {errors.subject}
                </small>
              ) : null}
            </label>
            <label className="form-field">
              <span>Message</span>
              <textarea
                maxLength={2000}
                name="message"
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="A little context goes a long way…"
                rows={4}
                value={fields.message}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message ? (
                <small className="field-error" id="message-error">
                  {errors.message}
                </small>
              ) : null}
            </label>
            <div className="form-submit-row">
              <button className="button-strong" type="submit">
                Let's Connect <Send aria-hidden="true" size={15} />
              </button>
              
            </div>
            {feedback ? (
              <p aria-live="polite" className="form-feedback">
                {feedback.startsWith("Your email app") ? (
                  <Check aria-hidden="true" size={15} />
                ) : null}
                {feedback}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
