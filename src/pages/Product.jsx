import React, { useContext } from "react";
import './Css/Product.css'
import {ShopContext} from '../context/ShopContext'
import { useParams } from "react-router-dom";
import Breadcrum from "../components/Breadcrum/Breadcrum";
import ProductDisplay from "../components/ProductDisplay/ProductDisplay";
import RelatedProducts from "../components/RelatedProducts/RelatedProducts";
// import DescriptionBox from "../components/DescriptionBox/DescriptionBox";
// import all_product from "../components/Assets/all_product";
export default function Product(){
    const {all_product}=useContext(ShopContext);
    const {productId}=useParams();
    const product =all_product.find((e)=> e.id=== Number(productId));
    // if(!product){
    //     console.error("product not found",productId)
    //     return <div>not found</div>
        
    // }
    return(
        <div className="product" >
            <Breadcrum product={product}/>
            <ProductDisplay product={product}/>
            {/* <DescriptionBox/> */}
            <RelatedProducts/>
        </div>
    )
}