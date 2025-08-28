import React, { useState, useEffect, useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import { CartContext, Product } from "../context/CartContext"; 

function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState(1000);

  const cartContext = useContext(CartContext);
  if (!cartContext) throw new Error("CartContext must be used within a CartProvider");
  const { addToCart } = cartContext;

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);

        const cats: string[] = [];
        data.forEach((item: Product) => {
          if (!cats.includes(item.category)) cats.push(item.category);
        });
        setCategories(cats);
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    let temp = products;
    if (selectedCategory !== "all") {
      temp = temp.filter((item) => item.category === selectedCategory);
    }
    temp = temp.filter((item) => item.price <= priceRange);
    setFilteredProducts(temp);
  }, [selectedCategory, priceRange, products]);

  return (
    <div className="row mt-5 pt-5">
      <div className="col-md-3">
        <div className="card p-3">
          <h5>Filters</h5>
          <div>
            <label>Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="form-select"
            >
              <option value="all">All</option>
              {categories.map((c, i) => (
                <option key={i} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-3">
            <label>Max Price: ${priceRange}</label>
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange}
              onChange={(e) => setPriceRange(parseInt(e.target.value))}
              className="form-range"
            />
          </div>
        </div>
      </div>

      <div className="col-md-9">
        <div className="row">
          {filteredProducts.map((product) => (
            <div key={product.id} className="col-md-4 mb-4">
              <Link 
                href={`/product/${product.id}`} 
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card h-100">
                  <Image
                    src={product.image}
                    alt={product.title}
                    width={200}
                    height={200}
                    style={{ objectFit: "contain", padding: "10px" }}
                    className="card-img-top"
                  />
                  <div className="card-body">
                    <h6>{product.title}</h6>
                    <p>
                      Price: <b>${product.price}</b>
                    </p>
                    <button
                      className="btn btn-outline-primary"
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart(product);
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductList;
