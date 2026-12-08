import Modal from 'react-bootstrap/Modal';
import FlashButton from './FlashButton.jsx';
import SafeImage from './SafeImage.jsx';
import { formatPrice } from '../utils.js';

export default function ProductModal({ product, show, onHide, onAdd }) {
  return (
    <Modal id="productModal" show={show} onHide={onHide} size="lg" centered>
      {product && (
        <div className="position-relative">
          <button type="button" className="btn-close modal-close" aria-label="Close" onClick={onHide} />
          <div className="modal-grid">
            <div className="modal-media">
              <SafeImage id="modal-image" src={product.image} alt={product.title} />
            </div>
            <div className="modal-info">
              <span className="product-tag" id="modal-category">{product.category}</span>
              <h3 id="modal-title">{product.title}</h3>
              <div className="price" id="modal-price">{formatPrice(product.price_cents)}</div>
              <p id="modal-description">{product.description || ''}</p>
              <FlashButton
                id="modal-add"
                className="btn-add btn-block"
                label="Add to cart"
                flashLabel={'Added \u2713'}
                duration={1000}
                onClick={() => onAdd(product.id)}
              />
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
