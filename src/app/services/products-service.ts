import { ServiceBase } from "./service-base";
export class ProductService extends ServiceBase {
  static getProducts = async () => {
    const data = await fetch(this.getUrl("/products"));
    const products = await data.json();
    return products;
  };

  static getProductbyId = async (id:number) => {
     const productresp= await fetch(this.getUrl("/products/" +id));
    const product = await productresp.json();
    return product;
  }
}
