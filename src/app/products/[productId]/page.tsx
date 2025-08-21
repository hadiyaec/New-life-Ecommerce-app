import GotoCartButton from '@/app/components/nav/GotoCartButton';
import { ProductService } from '@/app/services/products-service';
import React from 'react'
export async function generateMetadata(props:any){
  console.log("generatemetadata",props)
   const productid=await props.params.productId;
    var product;
    if(productid){
        product = await ProductService.getProductbyId(productid);
        return {
          title:product.title
        }
    }
    return {
        title:"prod detaile page"
    }
}

export default async function ProductDetail(props:any) {
    console.log(props);
    const productid=props.params.productId;
    var product;
    if(productid){
        product = await ProductService.getProductbyId(productid);
    }''
  return (
    <div style={{display:"flex",height:"480px"}}>
        <div>
            <img src={product.image} height={"290px"} style={{marginTop:"20px"}} />
        </div>
         <div style={{marginLeft:"15px",marginTop:"30px"}}>
        <h3>{[product.title]}</h3>
        <h6>{[product.category]}</h6>
        <p>{[product.description]}</p>
        <p style={{ fontWeight: "bold" }}>₹{[product.price]}</p>
        <span className="fa fa-star checked" style={{color:"orange"}}></span>
        <span className="fa fa-star checked" style={{color:"orange"}}></span>
        <span className="fa fa-star checked" style={{color:"orange"}}></span>
        <span className="fa fa-star"></span>
        <span className="fa fa-star"></span>
    <h3>{product.title}</h3>
    

    <GotoCartButton product={product}/>
    </div>
    </div>
  )
}
