const trustItems = [
  { title: 'Free 10-day returns', subtitle: 'Easy doorstep pickups across India' },
  { title: 'Express shipping', subtitle: 'Delhi NCR & Mumbai same-day dispatch' },
  { title: 'Secure payments', subtitle: 'UPI • Cards • Paytm • PhonePe' },
];

export const TrustBar = () => (
  <section className="trust-bar">
    {trustItems.map((item) => (
      <div key={item.title}>
        <h5>{item.title}</h5>
        <p>{item.subtitle}</p>
      </div>
    ))}
  </section>
);

