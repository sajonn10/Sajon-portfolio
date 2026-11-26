export default function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-eyebrow">
        <span>{number}</span>
        <span className="eyebrow-rule" />
        <span>{eyebrow}</span>
      </div>
      <div className="section-heading-row">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </div>
  );
}

export { SectionHeading };
