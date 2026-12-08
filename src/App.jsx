import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Sidebar from './components/Sidebar.jsx';
import ProductCard from './components/ProductCard.jsx';
import ProductModal from './components/ProductModal.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import { useCart } from './hooks/useCart.js';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loadFailed, setLoadFailed] = useState(false);
  const [category, setCategory] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [sort, setSort] = useState('featured');
  const [cartOpen, setCartOpen] = useState(false);
  const [modalId, setModalId] = useState(null);
  const [modalShow, setModalShow] = useState(false);

  const { cart, addToCart, changeQty, removeFromCart, itemCount } = useCart();
  const [search, setSearch] = useState('');
  const query = search.toLowerCase();

  useEffect(() => {
    const t = setTimeout(() => setSearch(searchText.trim()), 180);
    return () => clearTimeout(t);
  }, [searchText]);

  useEffect(() => {
    fetch('./product_data.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setProducts)
      .catch((err) => {
        console.error('Could not load products:', err);
        setLoadFailed(true);
      });
  }, []);

  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  const counts = useMemo(
    () => products.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] || 0) + 1 }), {}),
    [products]
  );
  const categories = useMemo(() => Object.keys(counts).sort(), [counts]);

  const visible = useMemo(() => {
    const list = products.filter((p) => {
      const inCategory = category === 'All' || p.category === category;
      const matchesQuery =
        !query || p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
      return inCategory && matchesQuery;
    });
    if (sort === 'price-asc') list.sort((a, b) => a.price_cents - b.price_cents);
    else if (sort === 'price-desc') list.sort((a, b) => b.price_cents - a.price_cents);
    else if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [products, category, query, sort]);

  const resetFilters = () => {
    setCategory('All');
    setSearchText('');
    setSearch('');
    setSort('featured');
  };

  const openModal = (id) => {
    setModalId(id);
    setModalShow(true);
  };

  const title = query ? `Results for \u201C${search}\u201D` : category === 'All' ? 'All products' : category;

  return (
    <>
      <Header
        searchValue={searchText}
        onSearchChange={setSearchText}
        cartCount={itemCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <Hero />

      <main className="container-xl layout">
        <Sidebar
          categories={categories}
          counts={counts}
          total={products.length}
          active={category}
          onSelect={setCategory}
          sort={sort}
          onSortChange={setSort}
        />

        <section className="catalog" aria-label="Products">
          <div className="catalog-head">
            <h2 id="catalog-title">{title}</h2>
            <span className="result-count" id="result-count">
              {products.length > 0 && `${visible.length} ${visible.length === 1 ? 'item' : 'items'}`}
            </span>
          </div>

          {loadFailed ? (
            <div className="empty-state">
              <h3>Couldn't load products</h3>
              <p>Check that product_data.json is reachable, then refresh.</p>
            </div>
          ) : visible.length > 0 ? (
            <div className="product-grid" id="products">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} onView={openModal} onAdd={addToCart} />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="empty-state" id="no-results">
              <h3>No products match your search</h3>
              <p>Try a different keyword or clear the filters to see everything.</p>
              <button className="btn-ghost" type="button" id="clear-filters" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          ) : null}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container-xl footer-inner">
          <span className="brand-name">MiniStore</span>
          <span>Front-end eCommerce demo · React, CSS &amp; Bootstrap</span>
        </div>
      </footer>

      <CartDrawer
        show={cartOpen}
        onHide={() => setCartOpen(false)}
        cart={cart}
        byId={byId}
        onChangeQty={changeQty}
        onRemove={removeFromCart}
      />

      <ProductModal
        product={byId.get(modalId)}
        show={modalShow}
        onHide={() => setModalShow(false)}
        onAdd={addToCart}
      />
    </>
  );
}
