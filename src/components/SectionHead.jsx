/** Numbered section heading with an eyebrow, title and intro paragraph. */
export default function SectionHead({ number, eyebrow, id, title, center = false, children }) {
  return (
    <header className={`section__head${center ? " section__head--center" : ""} reveal`}>
      <p className="section__eyebrow"><span>{number}</span> {eyebrow}</p>
      <h2 className="section__title" id={id}>{title}</h2>
      <p className="section__sub">{children}</p>
    </header>
  );
}
