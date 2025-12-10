import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <article className="product-card">
      <div className="product-card__media">
        <img src={product.images[0]} alt={product.name} />
        {product.badges?.map((badge) => (
          <span key={badge} className="badge">
            {badge}
          </span>
        ))}
        <button className={`wishlist ${isWishlisted ? 'wishlist--active' : ''}`} onClick={() => toggleWishlist(product.id)}>
          {isWishlisted ? '♥' : '♡'}
        </button>
      </div>
      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <Link to={`/products/${product.id}`}>{product.name}</Link>
        <div className="product-card__pricing">
          <span>₹{product.price.toLocaleString('en-IN')}</span>
          <small>₹{product.mrp.toLocaleString('en-IN')}</small>
        </div>
        <p className="product-card__rating">
          ★ {product.rating} · {product.reviewCount} reviews
        </p>
        <button onClick={() => addToCart(product.id, product.sizes[0], product.colors[0])}>Add to Cart</button>
      </div>
    </article>
  );
};

