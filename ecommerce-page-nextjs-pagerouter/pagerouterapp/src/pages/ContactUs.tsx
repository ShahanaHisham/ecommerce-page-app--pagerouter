import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faTwitter,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

const ContactUs = () => {
  return (
    <div className="contact-us mt-5 pt-5 text-center">
      <h1>Contact Us</h1>
      <p>
        We&apos;re here to help! Whether you have questions about your order, need
        assistance with our products, or want to provide feedback, feel free to
        reach out to us.
      </p>

      <section className="contact-info">
        <h2>Get in Touch</h2>
        <p>
          <strong>Customer Support Hours:</strong>
        </p>
        <p>
          Monday to Friday: 9 AM - 6 PM (EST)
          <br />
          Saturday: 10 AM - 4 PM (EST)
          <br />
          Sunday: Closed
        </p>

        <h3>Contact Information</h3>
        <ul>
          <li>
            <strong>Email:</strong>{" "}
            <a href="mailto:support@yourstore.com">eleanor@mystore.com</a>
          </li>
          <li>
            <strong>Phone:</strong> 8976045032
          </li>
          <li>
            <strong>Live Chat:</strong> Available on our website during business
            hours
          </li>
        </ul>
      </section>

      <section className="contact-form">
        <h2>Contact Form</h2>
        <p>
          Please fill out the form below, and we will get back to you as soon as
          possible.
        </p>

        <form className="px-5">
          <div className="mb-4">
            <input
              className="form-control form-control-lg"
              type="text"
              placeholder="Full Name"
              aria-label=".form-control-lg example"
            />
          </div>
          <div className="mb-4">
            <input
              className="form-control form-control-lg"
              type="email"
              placeholder="E-mail Address"
              aria-label=".form-control-lg example"
            />
          </div>
          <div className="mb-4">
            <input
              className="form-control form-control-lg"
              type="text"
              placeholder="Phone Number"
              aria-label=".form-control-lg example"
            />
          </div>
          <div className="mb-4">
            <input
              className="form-control form-control-lg"
              type="email"
              placeholder="Order Number"
              aria-label=".form-control-lg example"
            />
          </div>
          <div className="mb-4">
            <textarea
              className="form-control"
              id="exampleFormControlTextarea1"
              placeholder="Message :"
            ></textarea>
          </div>

          <button className="btn btn-primary" type="submit">
            Submit
          </button>
        </form>
      </section>

      <section className="faqs pt-5">
        <h2>Frequently Asked Questions (FAQs)</h2>
        <p>
          Before contacting us, you may want to check our FAQs for quick answers
          to common questions. <a href="/faqs">Link to FAQs</a>
        </p>
      </section>

      <section className="social-media">
        <h2>Follow Us on Social Media</h2>
        <p>Stay connected with us for updates, promotions, and more!</p>
        <ul className="list-unstyled d-flex justify-content-center gap-4 fs-4">
          <li>
            <a href="/facebook" aria-label="Facebook" className="text-decoration-none text-dark">
              <FontAwesomeIcon icon={faFacebook} />
            </a>
          </li>
          <li>
            <a href="/instagram" aria-label="Instagram" className="text-decoration-none text-dark">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          </li>
          <li>
            <a href="/twitter" aria-label="Twitter" className="text-decoration-none text-dark">
              <FontAwesomeIcon icon={faTwitter} />
            </a>
          </li>
          <li>
            <a href="/linkedin" aria-label="LinkedIn" className="text-decoration-none text-dark">
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
          </li>
        </ul>
      </section>

      <section className="store-location">
        <h2>Visit Our Store</h2>
        <p>
          If you prefer to speak to someone in person, visit us at:
          <br />
          <strong>Address:</strong>
          <br />
          Favily
          <br />
          Shop City, ST 12345
        </p>
      </section>
    </div>
  );
};

export default ContactUs;
