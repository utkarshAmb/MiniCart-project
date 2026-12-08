import FlashButton from './FlashButton.jsx';
import SafeImage from './SafeImage.jsx';
import { formatPrice } from '../utils.js';

export default function ProductCard({ product, onView, onAdd }) {
  return (
    <article className="product-card" data-id={product.id}>
      <div className="product-media">
        <span className="product-tag">{product.category}</span>
        <SafeImage className="product-image" src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="product-body">
        <h3 className="product-title">{product.title}</h3>
        <div className="product-price">{formatPrice(product.price_cents)}</div>
        <div className="product-actions">
          <button type="button" className="btn-ghost btn-view" onClick={() => onView(product.id)}>View</button>
          <FlashButton
            className="btn-add btn-add-trigger"
            label="Add to cart"
            flashLabel={'Added \u2713'}
            duration={1000}
            onClick={() => onAdd(product.id)}
          />
        </div>
      </div>
    </article>
  );
}
