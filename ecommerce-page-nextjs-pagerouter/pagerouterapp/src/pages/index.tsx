import React, { useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import { CartContext } from "../context/CartContext"; 
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  const context = useContext(CartContext);
  if (!context) throw new Error("CartContext must be used within a CartProvider");

  const { cartItems } = context;

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiar bg-dark fixed-top px-4 py-4">
        <div className="container-fluid">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="23"
            height="23"
            fill="currentColor"
            className="text-white-emphasis"
            viewBox="0 0 16 16"
          >
            <path d="M7.657 6.247c.11-.33.576-.33.686 0l.645 1.937a2.89 2.89 0 0 0 1.829 1.828l1.936.645c.33.11.33.576 0 .686l-1.937.645a2.89 2.89 0 0 0-1.828 1.829l-.645 1.936a.361.361 0 0 1-.686 0l-.645-1.937a2.89 2.89 0 0 0-1.828-1.828l-1.937-.645a.361.361 0 0 1 0-.686l1.937-.645a2.89 2.89 0 0 0 1.828-1.828zM3.794 1.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387A1.73 1.73 0 0 0 4.593 5.69l-.387 1.162a.217.217 0 0 1-.412 0L3.407 5.69A1.73 1.73 0 0 0 2.31 4.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387A1.73 1.73 0 0 0 3.407 2.31zM10.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732L9.1 2.137a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z" />
          </svg>

          <Link href="/Banner" className="navbar-brand fst-italic fw-semibold text-white">
            Favily
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link href="/Banner" className="nav-link text-white">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/ProductList" className="nav-link text-white">
                  Products
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/AboutUs" className="nav-link text-white">
                  About Us
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/ContactUs" className="nav-link text-white">
                  Contact Us
                </Link>
              </li>
            </ul>

            <form className="d-flex mx-3" role="search" onSubmit={(e) => e.preventDefault()}>
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-light" type="submit">
                Search
              </button>
            </form>

            <div className="d-flex justify-content-end align-items-center flex-grow-1">
              <Link href="/Cart" className="btn btn-outline-light position-relative ms-auto">
                Your Cart
                {cartItems.length > 0 && (
                  <span className="badge bg-white text-dark position-absolute top-0 start-100 translate-middle">
                    {cartItems.length}
                  </span>
                )}
                <FontAwesomeIcon icon={faCartShopping} className="ms-2" />
              </Link>
            </div>
          </div>
        </div>
          </nav>
          
          <div style={{ position: "relative", width: "100%", height: 0, paddingBottom: "100%",  }}>
                <Image
                  src="/Bannerimage.jpeg"
                  alt="Banner"
                  fill
                  style={{ objectFit: "contain" }}
                  sizes="100vw"
                  priority
                />
              </div>
    </>
  );
}
