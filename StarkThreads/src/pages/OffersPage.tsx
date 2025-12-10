import { offers } from '../data/products';

const OffersPage = () => (
  <div className="page page--offers">
    <h1>Offers & Coupons</h1>
    <div className="grid grid--offers">
      {offers.map((offer) => (
        <article key={offer.id} className="offer-card offer-card--large">
          <h3>{offer.title}</h3>
          <p>Use code {offer.code}. Valid till {offer.expires}.</p>
          <button className="btn btn--ghost">Copy Code</button>
        </article>
      ))}
    </div>
  </div>
);

export default OffersPage;

