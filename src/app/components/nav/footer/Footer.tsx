'use client'
import React, { useEffect } from 'react'

export default function Footer() {
    // useEffect(()=>{
    //     fetch('https://fakestoreapi.com/products')
    // },[])
  return (
    <div style={{height:"50px",width:"100%",backgroundColor:"rgb(62, 135, 148)"}}>
        <a href='#' style={{textDecoration:"none",color:"black",margin:"6px",marginLeft:"90px"}}>Become a seller</a>
        <a href='#' style={{textDecoration:"none",color:"black",margin:"2px",marginLeft:"80px"}}>Advertise</a>
        <a href='#' style={{textDecoration:"none",color:"black",margin:"2px",marginLeft:"80px"}}>Gift cards</a>
        <a href='#' style={{textDecoration:"none",color:"black",margin:"2px",marginLeft:"80px"}}>Help Center</a>
        <a href='#' style={{textDecoration:"none",color:"black",margin:"2px",marginLeft:"80px"}}>Contact Us</a>
        <a href='#' style={{textDecoration:"none",color:"black",margin:"2px",marginLeft:"80px"}}>About Us</a>
        <a href='#' style={{textDecoration:"none",color:"black",margin:"2px",marginLeft:"80px"}}>Careers</a>
    </div>
  )
}
