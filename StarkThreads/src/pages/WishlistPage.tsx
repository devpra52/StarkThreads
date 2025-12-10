import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const WishlistPage = () => {
  const { wishlist, catalog, addToCart, toggleWishlist } = useShop();
  const wishlistProducts = catalog.filter((product) => wishlist.includes(product.id));

  const handleAddToCart = (productId: string) => {
    const product = wishlistProducts.find((item) => item.id === productId);
    if (!product) return;
    const size = product.sizes[0];
    const color = product.colors[0];
    if (!size || !color) return;
    addToCart(productId, size, color);
  };

  if (wishlistProducts.length === 0) {
    return (
      <div className="page page--wishlist">
        <div className="wishlist-empty">
          <h2>Your wishlist is empty</h2>
          <p>Save products you love and add them to cart whenever you like.</p>
          <div className="wishlist-empty__actions">
            <Link to="/products" className="btn">
              Browse products
            </Link>
            <Link to="/offers" className="btn btn--ghost">
              Check live offers
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page page--wishlist">
      <header className="wishlist__header">
        <div>
          <p className="eyebrow">Saved fits</p>
          <h1>Wishlist ({wishlistProducts.length})</h1>
        </div>
        <span>Tip: You can add to cart directly from here.</span>
      </header>

      <div className="wishlist-grid">
        {wishlistProducts.map((product) => (
          <article key={product.id} className="wishlist-card">
            <div className="wishlist-card__media">
              <img src={product.images[0]} alt={product.name} />
              {product.badges?.[0] && <span className="badge">{product.badges[0]}</span>}
            </div>
            <div className="wishlist-card__body">
              <p className="muted">{product.category}</p>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-card__pricing">
                <span>₹{product.price.toLocaleString('en-IN')}</span>
                <small>₹{product.mrp.toLocaleString('en-IN')}</small>
              </div>
              <div className="wishlist-card__actions">
                <button type="button" className="btn" onClick={() => handleAddToCart(product.id)}>
                  Add to Cart
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => toggleWishlist(product.id)}>
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;

