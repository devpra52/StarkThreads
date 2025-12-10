import { useState } from 'react';

const timeline = ['Order Placed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

const OrderTrackingPage = () => {
  const [orderId, setOrderId] = useState('');
  const [activeStep, setActiveStep] = useState(2);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setActiveStep(Math.floor(Math.random() * timeline.length));
  };

  return (
    <div className="page">
      <h1>Track Your Order</h1>
      <form className="track-form" onSubmit={handleSubmit}>
        <input placeholder="Order ID or Phone" value={orderId} onChange={(e) => setOrderId(e.target.value)} />
        <button className="btn">Track</button>
      </form>

      <div className="timeline">
        {timeline.map((label, index) => (
          <div key={label} className={`timeline__step ${index <= activeStep ? 'timeline__step--active' : ''}`}>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <p className="muted">Need help? Reach us at support@starkthreads.in or WhatsApp +91 93114 69223.</p>
    </div>
  );
};

export default OrderTrackingPage;

