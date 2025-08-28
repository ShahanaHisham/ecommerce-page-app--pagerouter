import Link from 'next/link';
import React from 'react';

export default function Footer() {
  return (
    <footer className="px-1">
      <div className="footer-top">
        <div className="footer-col">
          <h3>Navigation</h3>
          <ul>
            <li>
              <Link href="/Home">Home</Link>
            </li>
            <li>
              <Link href="/ProductList">Products</Link>
            </li>
            <li>
              <Link href="/cart">Cart</Link>
            </li>
            <li>
              <Link href="/checkout">Checkout</Link>
            </li>
            <li>
              <Link href="/AboutUs">About Us</Link>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Legal</h3>
          <ul>
            <li>
              <Link href="/terms">Terms of Service</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/returns">Returns Policy</Link>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Contact</h3>
          <p>
            Favily
            <br />
            cochin, KERALA 673659
            <br />
            <a href="tel:555-1234">9087654387</a>
            <br />
            <a href="mailto:info@example.com">favily@mystore.com</a>
          </p>
        </div>
        <div className="footer-col">
          <h3>Follow Us</h3>
          <ul className="social-links">
            <li>
              <Link href="/">
                <i className="fab fa-facebook"></i>
              </Link>
            </li>
            <li>
              <Link href="/">
                <i className="fab fa-twitter"></i>
              </Link>
            </li>
            <li>
              <Link href="/">
                <i className="fab fa-instagram"></i>
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="newsletter">
          <h3>Newsletter</h3>
          <form>
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Sign Up</button>
          </form>
        </div>
        <div className="copyright">
          &copy; {new Date().getFullYear()} ELEANOR Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
