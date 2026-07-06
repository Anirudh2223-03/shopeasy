import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>🛒 ShopEasy</h2>
          <p>
            Your one-stop destination for premium electronics at the best prices.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <p>Home</p>
          <p>Products</p>
          <p>Cart</p>
          <p>Contact</p>
        </div>

        <div className="footer-section">
          <h3>Customer Support</h3>

          <p>Email: support@shopeasy.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Mon - Sat : 9 AM - 8 PM</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>

          <p>📘 Facebook</p>
          <p>📷 Instagram</p>
          <p>💼 LinkedIn</p>
          <p>🐦 X (Twitter)</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 ShopEasy. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;