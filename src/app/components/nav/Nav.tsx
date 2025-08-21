import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Nav() {
  return (
    <div className="container-fluid" style={{ margin: "0px", padding: "0px" }}>
      <div
        className="text-bg-info p-3"
        style={{
          height: "70px",
          width: "100%",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div>
          <Image src={'/images/logo.png'} alt="logo" width={60} height={50}/>
          {/* <img src={img} height={"50px"} /> */}
        </div>
        <div style={{ color: "black", fontFamily: "cursive" }}>
          
          <h1>New Life</h1>
        </div>
      </div>
      <div className="text-bg-primary p-3"style={{height:"50px"}}>
      <nav className="navbar navbar-expand-lg text-bg-primary p-3 " style={{justifyContent:"center",backgroundColor:"rgb(62, 135, 148)",height:"30px",marginLeft:"450px"}}>
        <div className="container-fluid">
          {/* <a className="navbar-brand" href="#">
            Quick ecomm
          </a> */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav">
                <Link className="nav-link" aria-current="page" href="/">Home</Link>
             
              <Link className="nav-link" href="/products">
                Products
              </Link>
              
              <Link className="nav-link" href="/aboutus">
               About us
              </Link>
               <Link className="nav-link" href="/contactus">
               Contact Us
              </Link>
              <Link className="nav-link" href="/cart">
               Cart<Image src={'/images/cart.svg'} alt="cart" height={24} width={24}/>
              </Link>
            </div>
          </div>
        </div>
      </nav>
      </div>
    </div>
  );
}
