import React from "react";
import OfferCard from "./OfferCard";

export default function OfferProduct() {
  const image1 = [
    {
      id: 1,
      title: "Upto 30% OFF",
      t1:"Bags",
      t2:"T-Shirts",
      t3:"Jackets",
      t4:"T-shirt",

      image1: "/images/bag.JPG",
       image2:
        "/images/tshirt1.JPG",
        image3: "/images/jacket1.JPG",
      image4: "/images/tshirt2.JPG",
    },
    {
      id: 2,
      title: "New Arrival ",
       t1:"Bracelets",
      t2:"Bangles",
      t3:"Rings",
      t4:"Rings",

     image1: "/images/brace1.JPG",
     image2: "/images/brace2.JPG",
     image3: "/images/ring1.JPG",
     image4: "/images/ring2.JPG",
        
    },
    {
      id: 3,
      title: "Buy Two Get 1 Free",
       t1:"T-shirts",
      t2:"Shorts",
      t3:"Inners",
      t4:"Jackets",
      image1:"/images/tshirt3.JPG",
      image2:"/images/shorts.JPG",
      image3:"/images/inner.JPG",
      image4:"/images/jacket2.JPG",
      
    },
    {
      id: 4,
      title: "Up to 50% OFF",
       t1:"Phone",
      t2:"Laptop",
      t3:"Monitor",
      t4:"SanDisk",
      
     image1: "/images/phone.JPG",
     image2: "/images/laptop.JPG",
     image3: "/images/monitor.JPG",
     image4: "/images/sandisk.JPG",
     
    },
];

 
  return <div>
    <div style={{display:"flex"}}>
        {image1.map((img1)=>{
            return <OfferCard key={img1.id} image1={img1}  />
        })}
       
    </div>
  </div>;
}
