import Magnetic from './Magnetic.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Header({ searchValue, onSearchChange, cartCount, onOpenCart }) {
  return (
    <header className="site-header">
      <div className="container-xl header-inner">
        <a className="brand" href="#" aria-label="MiniStore home">
          <img className="brand-logo" src="./logo-mark.png" alt="" />
          <span className="brand-name">MiniStore</span>
        </a>

        <form className="search" role="search" id="search-form" autoComplete="off" onSubmit={(e) => e.preventDefault()}>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          <input
            id="search-input"
            type="search"
            name="q"
            placeholder="Search products"
            aria-label="Search products"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </form>

        <div className="header-actions">
          <ThemeToggle />
          <Magnetic>
            <button className="icon-btn" type="button" aria-label="Open cart" onClick={onOpenCart}>
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {/* key restarts the bump animation whenever the count changes */}
              <span className="cart-badge" id="cart-count" key={cartCount} hidden={cartCount === 0}>{cartCount}</span>
            </button>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}
