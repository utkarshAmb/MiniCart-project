import Offcanvas from 'react-bootstrap/Offcanvas';
import FlashButton from './FlashButton.jsx';
import Magnetic from './Magnetic.jsx';
import SafeImage from './SafeImage.jsx';
import { formatPrice } from '../utils.js';

function EmptyCart() {
  return (
    <div className="cart-empty">
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
      </svg>
      <p>Your cart is empty. Add something from the catalogue to get started.</p>
    </div>
  );
}

export default function CartDrawer({ show, onHide, cart, byId, onChangeQty, onRemove }) {
  const lines = cart.map((item) => ({ item, product: byId.get(item.id) })).filter((l) => l.product);
  const totalCents = lines.reduce((sum, { item, product }) => sum + product.price_cents * item.quantity, 0);

  return (
    <Offcanvas id="cartDrawer" show={show} onHide={onHide} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title id="cartDrawerLabel">Your cart</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="d-flex flex-column p-0">
        <div className="cart-body" id="cart-lines">
          {cart.length === 0 ? <EmptyCart /> : lines.map(({ item, product }) => (
            <div className="cart-line" key={item.id}>
              <div className="cart-line-media"><SafeImage src={product.image} alt="" /></div>
              <div>
                <p className="cart-line-title">{product.title}</p>
                <div className="cart-line-meta">
                  <div className="qty">
                    <button type="button" aria-label="Decrease quantity" onClick={() => onChangeQty(item.id, -1)}>&minus;</button>
                    <span>{item.quantity}</span>
                    <button type="button" aria-label="Increase quantity" onClick={() => onChangeQty(item.id, 1)}>+</button>
                  </div>
                  <button type="button" className="cart-remove" onClick={() => onRemove(item.id)}>Remove</button>
                </div>
              </div>
              <div className="cart-line-price">{formatPrice(product.price_cents * item.quantity)}</div>
            </div>
          ))}
        </div>
        <div className="cart-foot" id="cart-foot" hidden={cart.length === 0}>
          <div className="cart-summary">
            <span className="label">Total</span>
            <span className="total" id="cart-total">{formatPrice(totalCents)}</span>
          </div>
          <Magnetic block>
            <FlashButton
              id="checkout-btn"
              className="btn-solid btn-block"
              label="Checkout"
              flashLabel={'Thanks! This is a demo \u2713'}
              duration={2200}
            />
          </Magnetic>
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  );
}
