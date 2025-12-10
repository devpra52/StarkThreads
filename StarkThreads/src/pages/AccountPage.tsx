import { products } from '../data/products';
import { useShop } from '../context/ShopContext';

const AccountPage = () => {
  const { addresses, wishlist } = useShop();
  const wishlistProducts = products.filter((product) => wishlist.includes(product.id));

  return (
    <div className="page page--account">
      <h1>My Account</h1>
      <section className="card">
        <h3>Profile</h3>
        <p>Yuvraj Singh</p>
        <p>yuvraj@starkthreads.in</p>
        <p>+91 93114 69223</p>
      </section>

      <section className="card">
        <h3>Order History</h3>
        <ul>
          <li>#STK12001 · Apex Runner Sneakers · Delivered</li>
          <li>#STK11987 · Oversized Essential Tee · Shipped</li>
        </ul>
      </section>

      <section className="card">
        <h3>Saved Addresses</h3>
        {addresses.map((address) => (
          <p key={address.id}>
            {address.label}: {address.line1}, {address.city} ({address.pin})
          </p>
        ))}
      </section>

      <section className="card">
        <h3>Wishlist</h3>
        {wishlistProducts.length ? (
          <ul>
            {wishlistProducts.map((product) => (
              <li key={product.id}>{product.name}</li>
            ))}
          </ul>
        ) : (
          <p>Your wishlist is empty.</p>
        )}
      </section>
    </div>
  );
};

export default AccountPage;

