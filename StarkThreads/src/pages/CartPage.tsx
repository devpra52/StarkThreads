import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';

const CartPage = () => {
  const { cart, subtotal, updateQuantity, removeFromCart } = useShop();
  const delivery = subtotal > 2999 ? 0 : 149;
  const total = subtotal + delivery;

  return (
    <div className="page page--cart">
      <div>
        <h1>Cart</h1>
        {cart.length === 0 && <p>Your bag is empty. <Link to="/products">Start shopping</Link></p>}
        {cart.map((item) => {
          const product = products.find((p) => p.id === item.productId)!;
          return (
            <div key={item.productId} className="cart-item">
              <img src={product.images[0]} alt={product.name} />
              <div>
                <h4>{product.name}</h4>
                <p>{item.size} · {item.color}</p>
                <p>₹{product.price.toLocaleString('en-IN')}</p>
                <div className="cart-item__actions">
                  <button onClick={() => updateQuantity(item.productId, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.productId, 1)}>+</button>
                  <button onClick={() => removeFromCart(item.productId)}>Remove</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <aside className="checkout-card">
        <h3>Order Summary</h3>
        <div className="checkout-card__row">
          <span>Subtotal</span>
          <span>₹{subtotal.toLocaleString('en-IN')}</span>
        </div>
        <div className="checkout-card__row">
          <span>Shipping</span>
          <span>{delivery === 0 ? 'Free' : `₹${delivery}`}</span>
        </div>
        <div className="checkout-card__row checkout-card__row--coupon">
          <div>
            <span>Coupon</span>
            <p className="muted small">Have a promo code? Apply it here.</p>
          </div>
          <button type="button" className="coupon-btn">
            Apply coupon
          </button>
        </div>
        <div className="checkout-card__total">
          <span>Total</span>
          <span>₹{total.toLocaleString('en-IN')}</span>
        </div>
        <Link to="/checkout" className="btn">
          Proceed to Checkout
        </Link>
        <p className="muted">Secure payments via UPI, Cards, COD, Paytm/PhonePe wallets.</p>
      </aside>
    </div>
  );
};

export default CartPage;

