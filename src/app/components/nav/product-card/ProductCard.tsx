'use client'
import Link from 'next/link';
import React, { useState } from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faTrash } from "@fortawesome/free-solid-svg-icons";

export default function ProductCard(props:any) {
    var prod = props.products;
    var [selectedProduct, setselectedProduct] = useState({});
    
    var selectProd =() => {
console.log("product=",prod);
setselectedProduct(prod);
    }
    function star(){
      var st="";
      for(var i=0;i<Math.round(prod.rating.rate);i++){
        st=st+'⭐'
      }
      return st
    }
    
  return (
    <div
      className="card"
      style={{ width: "18rem", marginRight: "3px", margin: "3px",boxShadow:"3px 3px 3px gray" }}
    >
      <img
        src={prod.image}
        className="card-img-top"
        alt="..."
        height={"290px"}
        width={"100px"}
      />
      <div className="card-body">
      <Link href={"/products/"+prod.id} style={{textDecoration:"none",color:"black"}}><h5 className="card-title">{prod.title}</h5> </Link>
        
        <p className="card-text">{prod.category}</p>
        <p className="card-text" style={{ fontWeight: "bold" }}>
          ₹{prod.price}
        </p>
        <span>{star()}{prod.rating.count}</span>
        {/* <span className="fa fa-star checked" style={{color:"orange"}}></span>
             <span className="fa fa-star checked" style={{color:"orange"}}></span>
        <span className="fa fa-star checked" style={{color:"orange"}}></span>
        <span className="fa fa-star"></span>
        <span className="fa fa-star"></span> */}

        <p className="card-text" style={{ color: "red" }}>
          {prod.rating.rate}/{prod.rating.count}
        </p>
   

      </div>
    </div>
    //    <Link href={'/products/' + prod.id}>
    //        <div onClick={selectProd}><img src={prod.image} height={"50px"}/>{prod.title}</div>
    //    </Link>
  )
}
