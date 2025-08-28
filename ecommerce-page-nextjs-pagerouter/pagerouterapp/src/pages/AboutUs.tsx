import React from "react";
import Image from "next/image";
import Link from "next/link";

const AboutUs = () => {
  return (
    <div className="about-us mt-5 pt-5 text-center">
      <h1 className="fw-bold">About Us</h1>

      <section className="journey mt-5">
        <h2>Our Journey</h2>
        <p>
          At <strong>ELEANOR</strong>, we believe that shopping should be an experience, not just a transaction. Founded in <strong>Year</strong>, our journey began with a simple idea: to provide high-quality products that bring joy and satisfaction to our customers. What started as a small venture has transformed into a thriving e-commerce platform, where passion meets innovation.
        </p>
      </section>

      <section className="mission">
        <h2>Our Mission</h2>
        <p>
          Our mission is to revolutionize the way you shop online. We strive to curate a diverse selection of products that cater to your needs while ensuring an enjoyable shopping experience. We are committed to sustainability, quality, and customer satisfaction, making every purchase a step toward a better future.
        </p>
      </section>

      <Image
        src="/image1.jpeg"
        alt="Our journey"
        width={800}
        height={400}
        className="mx-5 px-5"
      />

      <section className="offerings mt-5">
        <h2>What We Offer</h2>
        <ul>
          <li>
            <strong>Exceptional Quality:</strong> We source products from trusted suppliers, ensuring you receive only the best.
          </li>
          <li>
            <strong>Unmatched Variety:</strong> Whether you&apos;re looking for specific items or other items, we have something for everyone.
          </li>
          <li>
            <strong>Customer-Centric Service:</strong> Our dedicated support team is here to assist you, ensuring your shopping experience is smooth and enjoyable.
          </li>
        </ul>
      </section>

      <Image
        src="/image2.jpeg"
        alt="Our offerings"
        width={800}
        height={400}
        className="mx-5 px-5"
      />

      <section className="values mt-5">
        <h2>Our Values</h2>
        <ol>
          <li>
            <strong>Integrity:</strong> We believe in honest business practices and transparency with our customers.
          </li>
          <li>
            <strong>Innovation:</strong> We are constantly evolving, embracing new technologies and ideas to enhance your shopping experience.
          </li>
          <li>
            <strong>Community:</strong> We support local artisans and businesses, giving back to the community that supports us.
          </li>
        </ol>
      </section>

      <Image
        src="/image3.jpeg"
        alt="Our values"
        width={800}
        height={400}
        className="mx-5 px-5"
      />

      <section className="community mt-5">
        <h2>Join Our Community</h2>
        <p>
          We invite you to join our community of satisfied customers. Follow us on{" "}
          <a href="your-social-media-link">Social Media</a> for the latest updates, promotions, and behind-the-scenes looks at our operations. Your feedback is invaluable to us, and we encourage you to share your thoughts and experiences.
        </p>
      </section>

      <section className="testimonials">
        <h2>Testimonials</h2>
        <blockquote>
          <p>
            &quot;Shopping with Favily has been a delightful experience. The quality of the products is unmatched!&quot; - sushanth
          </p>
        </blockquote>
        <blockquote>
          <p>
            &quot;I love the variety and the ease of shopping online. Highly recommend!&quot; - Gurpreet
          </p>
        </blockquote>
      </section>

      <section className="contact">
        <h2>Get in Touch</h2>
        <p>
          Have questions or suggestions? We&apos;d love to hear from you! Reach out to us at{" "}
          <a href="mailto:contact@favily.com">contact@favily.com</a> or visit our{" "}
          <Link href="/faq">FAQ page</Link> for more information.
        </p>
      </section>
    </div>
  );
};

export default AboutUs;
