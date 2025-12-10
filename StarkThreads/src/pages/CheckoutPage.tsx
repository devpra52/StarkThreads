import { useState } from 'react';
import { useShop } from '../context/ShopContext';

const CheckoutPage = () => {
  const { subtotal, paymentMethods, addresses } = useShop();
  const [step, setStep] = useState<'address' | 'payment' | 'review'>('address');
  const [selectedAddress, setSelectedAddress] = useState(addresses[0]?.id);
  const [payment, setPayment] = useState(paymentMethods[0]);

  return (
    <div className="page page--checkout">
      <h1>Checkout</h1>
      <div className="steps">
        {['address', 'payment', 'review'].map((stage) => (
          <div key={stage} className={`steps__item ${step === stage ? 'steps__item--active' : ''}`}>
            {stage.toUpperCase()}
          </div>
        ))}
      </div>

      {step === 'address' && (
        <section className="card">
          <h3>Select Address</h3>
          {addresses.map((address) => (
            <label key={address.id} className="address-card">
              <input type="radio" checked={selectedAddress === address.id} onChange={() => setSelectedAddress(address.id)} />
              <div>
                <strong>
                  {address.label} · {address.name}
                </strong>
                <p>
                  {address.line1}, {address.city}
                </p>
                <p>
                  {address.state} — {address.pin}
                </p>
                <p>{address.phone}</p>
              </div>
            </label>
          ))}
          <button className="btn" onClick={() => setStep('payment')}>
            Continue to Payment
          </button>
        </section>
      )}

      {step === 'payment' && (
        <section className="card">
          <h3>Payment Method</h3>
          {paymentMethods.map((method) => (
            <label key={method} className="radio-card">
              <input type="radio" checked={payment === method} onChange={() => setPayment(method)} />
              <span>{method}</span>
            </label>
          ))}
          <div className="payment-grid">
            <input placeholder="Card number / UPI ID" />
            <input placeholder="Name on card" />
            <input placeholder="Expiry" />
            <input placeholder="CVV / OTP" />
          </div>
          <button className="btn" onClick={() => setStep('review')}>
            Review Order
          </button>
        </section>
      )}

      {step === 'review' && (
        <section className="card">
          <h3>Review & Confirm</h3>
          <p>Order total: ₹{subtotal.toLocaleString('en-IN')}</p>
          <p>Delivery ETA: 3-5 days</p>
          <button className="btn btn--success">Place Order</button>
          <p className="muted">You will receive SMS + email confirmation with tracking link.</p>
        </section>
      )}
    </div>
  );
};

export default CheckoutPage;

