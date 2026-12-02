/** Numbered page heading with an eyebrow, title (the page's h1) and intro paragraph. */
export default function SectionHead({ number, eyebrow, id, title, center = false, children }) {
  return (
    <header className={`section__head${center ? " section__head--center" : ""} reveal`}>
      <p className="section__eyebrow"><span>{number}</span> {eyebrow}</p>
      <h1 className="section__title" id={id}>{title}</h1>
      <p className="section__sub">{children}</p>
    </header>
  );
}
