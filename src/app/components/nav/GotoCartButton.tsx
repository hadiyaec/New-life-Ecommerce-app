"use client";

import Link from "next/link";

export default function GotoCartButton(props: any) {
  console.log("data",props)
  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(props.product);
    localStorage.setItem("cart", JSON.stringify(cart));
  };

  return (
    <div>
      <Link href={"/cart"}><button
        className="btn btn-primary"
        type="button"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button></Link>
    </div>
  );
}
