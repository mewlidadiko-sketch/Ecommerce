import React from "react";
import { Link } from "react-router-dom";
// import Product from "../../pages/Product";
import './Item.css';
//  import ProductDisplay from "../ProductDisplay/ProductDisplay";
export default function Item(props){
    return(
        <div className="item">
            <Link to={`/product/${props.id}`}><img onClick={window.scrollTo(0,0)} src={props.image}  alt=""/></Link> 
            <p>{props.name}</p>
            <div className="item-price">
                <div className="item-price-new">
                    {props.new_price}
                </div>
                <div className="item-price-old">
                    {props.old_price}
                </div>
            </div>
            </div>
    )
}