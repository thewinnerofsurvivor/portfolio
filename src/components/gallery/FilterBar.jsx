/**
 * A row of toggle buttons, one per technology plus "All". The parent owns the
 * selected value; FilterBar only reports clicks through `onChange`.
 *
 * `options` is an array of { name, count }.
 */
export default function FilterBar({ options, total, active, onChange }) {
  const all = [{ name: "All", count: total }, ...options];

  return (
    <div className="filter-bar" role="group" aria-label="Filter projects by technology">
      {all.map(({ name, count }) => (
        <button
          type="button"
          key={name}
          className="filter-bar__btn"
          aria-pressed={active === name}
          onClick={() => onChange(name)}
        >
          {name}
          <span className="filter-bar__count" aria-hidden="true">{count}</span>
        </button>
      ))}
    </div>
  );
}
