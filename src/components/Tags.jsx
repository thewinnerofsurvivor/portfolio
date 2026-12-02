/** A row of pill-style tags, named by `label` or by the id of a visible heading. */
export default function Tags({ items, label, labelledBy }) {
  return (
    <ul className="tags" aria-label={labelledBy ? undefined : label} aria-labelledby={labelledBy}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
