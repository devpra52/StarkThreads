import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useShop } from '../context/ShopContext';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId) ?? products[0];
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const isWishlisted = wishlist.includes(product.id);

  const fbtProducts = useMemo(
    () => product.frequentlyBoughtTogether?.map((id) => products.find((item) => item.id === id)).filter(Boolean) ?? [],
    [product],
  );

  return (
    <div className="page page--pdp">
      <div className="pdp">
        <div className="pdp__gallery">
          {product.images.map((image) => (
            <img key={image} src={image} alt={product.name} />
          ))}
        </div>
        <div className="pdp__info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <div className="product-card__pricing">
            <span>₹{product.price.toLocaleString('en-IN')}</span>
            <small>₹{product.mrp.toLocaleString('en-IN')}</small>
          </div>
          <p className="product-card__rating">
            ★ {product.rating} · {product.reviewCount} reviews
          </p>

          <div className="pdp__selectors">
            <div>
              <p>Size</p>
              <div className="filters__chips">
                {product.sizes.map((size) => (
                  <button key={size} className={size === selectedSize ? 'chip chip--active' : 'chip'} onClick={() => setSelectedSize(size)}>
                    {size}
                  </button>
                ))}
              </div>
              <Link to="/size-guide" className="pdp__link">
                Size Guide
              </Link>
            </div>

            <div>
              <p>Color</p>
              <div className="filters__chips">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    className={color === selectedColor ? 'chip chip--active' : 'chip'}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pdp__actions">
            <button className="btn" onClick={() => addToCart(product.id, selectedSize, selectedColor)}>
              Add to Cart
            </button>
            <button className="btn btn--ghost">Buy Now</button>
            <button
              className={`btn btn--wishlist ${isWishlisted ? 'is-active' : ''}`}
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={isWishlisted}
            >
              {isWishlisted ? 'In Wishlist' : 'Add to Wishlist'}
            </button>
          </div>

          <div className="pdp__meta">
            <h4>Product Details</h4>
            <p>{product.description}</p>
            <ul>
              <li>Material: {product.material}</li>
              <li>Return: 10 days free pick-up</li>
              <li>Exchange: Instant size exchange available</li>
              <li>Warranty: Quality assured for 6 months</li>
              <li>Shipping: Free delivery above ₹999</li>
            </ul>
          </div>

          <div className="pdp__policies">
            <div>
              <h5>Return & Refund</h5>
              <p>Initiate within 10 days. Instant refunds on prepaid orders.</p>
            </div>
            <div>
              <h5>Customer Reviews</h5>
              <p>"Love the craftsmanship and comfort!" — Riya, Mumbai</p>
            </div>
          </div>
        </div>
      </div>

      {!!fbtProducts.length && (
        <section className="section">
          <div className="section__header">
            <h2>Frequently bought together</h2>
          </div>
          <div className="grid grid--products">
            {fbtProducts.map((item) => (
              <ProductCard key={item?.id} product={item!} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetailPage;

