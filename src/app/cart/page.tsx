"use client";

import { useEffect, useState } from "react";

export default function CartPage(props:any) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);
  const handleRemove = (indexToRemove: number) => {
    const updatedCart = [...cart];
    updatedCart.splice(indexToRemove, 1);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div style={{height:"480px",overflow:"auto"}}>
      <h1>🛒Your Cart</h1>
      {cart.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        cart.map((item:any, index:number) => (
           
          <div  style={{display:"flex",marginTop:"9px"}} key={index}>
            <div>
            <img src={item.image} width={100} />
            </div>
            <div style={{marginLeft:"50px",marginTop:"6px"}}>
            <h5>{item.title}</h5><br></br>
            <h5>Rs.{item.price}</h5>
            <button className='btn btn-warning' onClick={() => handleRemove(index)}>Remove</button>
            </div>
          </div>
          
          
        ))
      )}
    </div>
  );
}
