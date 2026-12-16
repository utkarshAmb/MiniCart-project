import { useEffect, useId, useRef, useState } from 'react';

/* Same four values the old <select> had; it calls onChange exactly the same way. */
const OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
];

/* Origin-aware dropdown: the list scales out of the trigger button. */
export default function SortMenu({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [focusIndex, setFocusIndex] = useState(0);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const listRef = useRef(null);
  const optionRefs = useRef([]);
  const id = useId();

  const selectedIndex = Math.max(0, OPTIONS.findIndex((o) => o.value === value));

  const openMenu = (index = selectedIndex) => {
    const btn = btnRef.current;
    const list = listRef.current;
    list.style.setProperty('--ox', `${btn.offsetLeft + btn.offsetWidth / 2 - list.offsetLeft}px`);
    list.style.setProperty('--oy', `${btn.offsetTop + btn.offsetHeight / 2 - list.offsetTop}px`);
    setFocusIndex(index);
    setOpen(true);
  };

  const close = (returnFocus) => {
    setOpen(false);
    if (returnFocus) btnRef.current.focus();
  };

  const choose = (index) => {
    onChange(OPTIONS[index].value);
    close(true);
  };

  useEffect(() => {
    if (open) optionRefs.current[focusIndex]?.focus();
  }, [open, focusIndex]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!wrapRef.current.contains(e.target)) close(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const onButtonKey = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      openMenu();
    }
  };

  const onListKey = (e) => {
    const last = OPTIONS.length - 1;
    if (e.key === 'ArrowDown') { e.preventDefault(); setFocusIndex((i) => (i === last ? 0 : i + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setFocusIndex((i) => (i === 0 ? last : i - 1)); }
    else if (e.key === 'Home') { e.preventDefault(); setFocusIndex(0); }
    else if (e.key === 'End') { e.preventDefault(); setFocusIndex(last); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(focusIndex); }
    else if (e.key === 'Escape') { e.preventDefault(); close(true); }
    else if (e.key === 'Tab') close(false);
  };

  return (
    <div className="sort-menu" ref={wrapRef}>
      <span className="sort-label" id={`${id}-label`}>Sort by</span>
      <button
        ref={btnRef}
        type="button"
        className="sort-trigger"
        id="sort-select"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label sort-select`}
        onClick={() => (open ? close(false) : openMenu())}
        onKeyDown={onButtonKey}
      >
        <span>{OPTIONS[selectedIndex].label}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <ul
        ref={listRef}
        className={open ? 'sort-list is-open' : 'sort-list'}
        role="listbox"
        aria-labelledby={`${id}-label`}
        aria-activedescendant={open ? `${id}-opt-${focusIndex}` : undefined}
        onKeyDown={onListKey}
      >
        {OPTIONS.map((o, i) => (
          <li
            key={o.value}
            id={`${id}-opt-${i}`}
            ref={(el) => { optionRefs.current[i] = el; }}
            role="option"
            tabIndex={-1}
            aria-selected={i === selectedIndex}
            className={i === focusIndex ? 'is-focused' : undefined}
            onClick={() => choose(i)}
            onMouseEnter={() => setFocusIndex(i)}
          >
            {o.label}
            {i === selectedIndex && (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
