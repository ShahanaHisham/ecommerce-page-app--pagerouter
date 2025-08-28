import React, { useContext, useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { CartContext, Product } from "../../context/CartContext"; 

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query; 

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const context = useContext(CartContext);
  if (!context) {
    throw new Error("CartContext must be used within a CartProvider");
  }
  const { addToCart } = context;

  useEffect(() => {
    if (!id) return;

    async function fetchProduct() {
      try {
        setLoading(true);
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");
        const data: Product = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) return <div>Loading...</div>;

  if (!product) return <div>Product not found.</div>;

  return (
    <div className="product-detail mt-5 pt-5 text-center">
      <h2>{product.title}</h2>
      <Image
        src={product.image}
        alt={product.title}
        width={300}
        height={300}
        style={{ objectFit: "contain" }}
      />
      <p className="pt-3 fw-bold">Price: ${product.price}</p>
      <p>Category: {product.category}</p>
      <p>Description: {product.description}</p>
      <button
        className="btn btn-outline-primary mb-4"
        onClick={() => addToCart && addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}
