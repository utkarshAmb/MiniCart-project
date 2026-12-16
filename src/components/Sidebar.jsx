import { useLayoutEffect, useRef } from 'react';
import SortMenu from './SortMenu.jsx';

export default function Sidebar({ categories, counts, total, active, onSelect, sort, onSortChange }) {
  const listRef = useRef(null);
  const pillRef = useRef(null);

  /* Tap pill glide: move the highlight to the active category button. */
  useLayoutEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    const place = () => {
      const btn = list.querySelector('button.is-active');
      if (!btn) return;
      pill.style.setProperty('--x', `${btn.offsetLeft}px`);
      pill.style.setProperty('--y', `${btn.offsetTop}px`);
      pill.style.setProperty('--w', `${btn.offsetWidth}px`);
      pill.style.setProperty('--h', `${btn.offsetHeight}px`);
    };
    place();
    const raf = requestAnimationFrame(() => pill.classList.add('ready'));
    const ro = new ResizeObserver(place);
    ro.observe(list);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [active, categories]);

  return (
    <aside className="sidebar" aria-label="Filters">
      <h3>Categories</h3>
      <ul className="filter-list" id="category-list" ref={listRef}>
        <li className="filter-pill" ref={pillRef} aria-hidden="true" />
        {['All', ...categories].map((cat) => (
          <li key={cat}>
            <button
              type="button"
              className={cat === active ? 'is-active' : undefined}
              aria-pressed={cat === active}
              onClick={() => onSelect(cat)}
            >
              <span>{cat}</span>
              <span className="count">{cat === 'All' ? total : counts[cat]}</span>
            </button>
          </li>
        ))}
      </ul>
      <hr />
      <SortMenu value={sort} onChange={onSortChange} />
    </aside>
  );
}
