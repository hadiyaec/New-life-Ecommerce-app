import React, { Suspense } from 'react'
import ProductCard from '../components/nav/product-card/ProductCard';
import { ProductService } from '../services/products-service';
import ProductList from '../components/ProductList';
import { cookies } from 'next/headers'
import { headers } from 'next/headers'

export default async function product() {
  //cookie
  const cookieStore = await cookies()
  const token = cookieStore.get('authtoken');
  console.log("token",token,token?.value)

  //Header
   const headersList = await headers()
  const userAgent = headersList.get('user-agent')
  console.log("referer:", userAgent);
  console.log("host",headersList.get('Host'));

  //   const data = await fetch('https://fakestoreapi.com/products')
  // const products = await data.json()
  // var products= await ProductService.getProducts();
  return (
    <Suspense fallback={<span style={{color:"green"}}>Loading...</span>}>
      <ProductList />
    </Suspense>
    // <div> 
    //   {products.map((p:any) => {
    //     return <ProductCard key={p.id} products={p}/>;
    //   })
    // }
    // </div>
  )
}

