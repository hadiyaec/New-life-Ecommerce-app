import React from 'react'
import { ProductService } from '../services/products-service';
import ProductCard from './nav/product-card/ProductCard';

export default async function ProductList() {
    var products= await ProductService.getProducts();
  return (
     <div  className="container-fluid"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
          }}> 
      {products.map((p:any) => {
        return <ProductCard key={p.id} products={p}/>;
      })
    }
    </div>
  )
}
