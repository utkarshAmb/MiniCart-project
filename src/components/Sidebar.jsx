export default function Sidebar({ categories, counts, total, active, onSelect, sort, onSortChange }) {
  return (
    <aside className="sidebar" aria-label="Filters">
      <h3>Categories</h3>
      <ul className="filter-list" id="category-list">
        {['All', ...categories].map((cat) => (
          <li key={cat}>
            <button
              type="button"
              className={cat === active ? 'is-active' : undefined}
              onClick={() => onSelect(cat)}
            >
              <span>{cat}</span>
              <span className="count">{cat === 'All' ? total : counts[cat]}</span>
            </button>
          </li>
        ))}
      </ul>
      <hr />
      <div className="sort-field">
        <label htmlFor="sort-select">Sort by</label>
        <select id="sort-select" value={sort} onChange={(e) => onSortChange(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>
    </aside>
  );
}
