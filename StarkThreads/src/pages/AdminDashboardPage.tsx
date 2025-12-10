const AdminDashboardPage = () => (
  <div className="page page--admin">
    <h1>Admin Panel</h1>
    <div className="admin-grid">
      <section className="card">
        <h3>Add / Edit Product</h3>
        <input placeholder="Product Name" />
        <select>
          <option>Shoes</option>
          <option>T-Shirts</option>
          <option>Jeans</option>
          <option>Premium Socks</option>
        </select>
        <input placeholder="Price (₹)" type="number" />
        <textarea placeholder="Description" rows={3} />
        <input placeholder="Image URL" />
        <button className="btn">Save Product</button>
      </section>
      <section className="card">
        <h3>Orders & Stock</h3>
        <ul>
          <li>Pending Orders: 08</li>
          <li>Low Stock Alerts: 03</li>
          <li>Returns awaiting QA: 02</li>
        </ul>
        <button className="btn btn--ghost">Download CSV</button>
      </section>
      <section className="card">
        <h3>Discount Coupons</h3>
        <input placeholder="Code" />
        <input placeholder="Discount %" type="number" />
        <input placeholder="Expiry Date" type="date" />
        <button className="btn">Create Coupon</button>
      </section>
      <section className="card">
        <h3>Customers</h3>
        <p>4,829 registered users</p>
        <p>Top Cities: Delhi, Mumbai, Bengaluru</p>
        <button className="btn btn--ghost">View Customer List</button>
      </section>
    </div>
  </div>
);

export default AdminDashboardPage;

