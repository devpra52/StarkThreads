import { Link } from 'react-router-dom';
import { featuredBanners, offers, products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { TrustBar } from '../components/TrustBar';

const HomePage = () => {
  // Get diverse products with unique images
  const newArrivals = products.filter((product) => product.isNewArrival).slice(0, 4);
  const bestSellers = products
    .filter((product) => product.badges?.includes('Best Seller') && !product.isNewArrival)
    .slice(0, 4);
  const featuredProducts = products
    .filter((product) => !product.isNewArrival && !product.badges?.includes('Best Seller'))
    .slice(0, 12);

  return (
    <div className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Minimal Modern Fashion</p>
          <h1>Clothing and footwear engineered for long days.</h1>
          <p>Thoughtful silhouettes, premium fabrics, precise fits. Designed in India, inspired by global runways.</p>
          <div className="hero__actions">
            <Link to="/products" className="btn">
              Shop All
            </Link>
            <Link to="/products?category=Shoes" className="btn btn--ghost">
              Explore Footwear
            </Link>
          </div>
        </div>
        <div className="hero__card">
          <p>New Arrival</p>
          <h3>SS25 Drop 01</h3>
          <p>Oversized tees, selvedge denim, breathable premium socks.</p>
        </div>
      </section>

      <TrustBar />

      <section className="section">
        <div className="section__header">
          <h2>Offer Banners</h2>
          <Link to="/offers">View All</Link>
        </div>
        <div className="grid grid--banners">
          {featuredBanners.map((banner) => (
            <Link key={banner.title} to={banner.href} className="banner-card">
              <p className="eyebrow">{banner.subtitle}</p>
              <h3>{banner.title}</h3>
              <span>{banner.cta} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <h2>New Arrivals</h2>
          <Link to="/products?tag=new">Browse drop</Link>
        </div>
        <div className="grid grid--products">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <h2>Best Sellers</h2>
          <Link to="/products">Shop collection</Link>
        </div>
        <div className="grid grid--products">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <h2>Featured Products</h2>
          <Link to="/products">View All</Link>
        </div>
        <div className="grid grid--products">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section offers">
        <h2>Live Offers</h2>
        <div className="grid grid--offers">
          {offers.map((offer) => (
            <div key={offer.id} className="offer-card">
              <p>{offer.title}</p>
              <strong>Use code {offer.code}</strong>
              <small>Valid till {offer.expires}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;

