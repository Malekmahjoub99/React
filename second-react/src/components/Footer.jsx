const Footer = () => {
  return (
    <footer id="footer" className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>LaptopHub</h2>
          <p>Your trusted destination for laptops and technology.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: info@laptopzone.com</p>
          <p>Phone: +216 XX XXX XXX</p>
          <p>Location: Tunisia</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 LaptopHub. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
