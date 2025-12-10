import { Link } from 'react-router-dom';
import { fandomCollections, mainCategories } from '../data/categories';

const CategoriesPage = () => (
  <div className="page page--categories">
    <header className="categories__hero">
      <div>
        <p className="eyebrow">Shop by vibe</p>
        <h1>Main Categories</h1>
        <p>
          Discover curated edits for men, women, kids, footwear, accessories, and fandom collections. Everything is
          sorted so you never have to hunt for fits again.
        </p>
      </div>
      <div className="categories__cta">
        <span>New: Capsule drops every Friday</span>
        <Link to="/products" className="btn">
          Shop All Products
        </Link>
      </div>
    </header>

    <section className="grid categories__grid">
      {mainCategories.map((category) => (
        <article key={category.title} className="category-card">
          <div className="category-card__header">
            <h3>{category.title}</h3>
            {category.highlight && <span>{category.highlight}</span>}
          </div>
          <p className="category-card__description">{category.description}</p>
          <ul>
            {category.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="category-card__actions">
            <Link to={`/products?category=${encodeURIComponent(category.title)}`} className="btn btn--ghost">
              Explore {category.title}
            </Link>
          </div>
        </article>
      ))}
    </section>

    <section className="section fandoms">
      <div className="section__header">
        <h2>Collections & Fandoms</h2>
        <span>Limited edition drops & collabs</span>
      </div>
      <div className="fandoms__grid">
        {fandomCollections.map((fandom) => (
          <div key={fandom} className="fandom-card">
            <h4>{fandom}</h4>
            <p>Shop apparel, accessories & exclusive collabs.</p>
            <Link to={`/products?query=${encodeURIComponent(fandom)}`}>View merch →</Link>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default CategoriesPage;

