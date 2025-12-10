const faqs = [
  { q: 'What is your return policy?', a: '10-day free pickup with instant refunds on prepaid orders.' },
  { q: 'Do you offer size exchanges?', a: 'Yes, instant size exchanges on apparel within 10 days.' },
  { q: 'How long does shipping take?', a: 'Metro cities: 2-4 days. Other locations: 4-6 days.' },
];

const ContactPage = () => (
  <div className="page page--contact">
    <h1>Contact & Support</h1>
    <div className="contact-grid">
      <section className="card">
        <h3>Write to us</h3>
        <input placeholder="Full Name" />
        <input placeholder="Email" />
        <textarea placeholder="How can we help you?" rows={4} />
        <button className="btn">Submit</button>
      </section>

      <section className="card">
        <h3>Reach us</h3>
        <p>support@starkthreads.in</p>
        <p>+91 93114 69223</p>
        <p>WhatsApp: +91 90000 11111</p>
        <p>Return Centre: 12/4 Udyog Vihar, Gurugram</p>
      </section>
    </div>

    <section className="faq">
      <h3>FAQs</h3>
      {faqs.map((item) => (
        <details key={item.q} open>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </section>
  </div>
);

export default ContactPage;

