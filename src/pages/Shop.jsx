import React from "react";
import Offers from "../components/Offers/Offers";
import Popular from '../components/Popular/Popular'
import Hero from '../components/Hero/Hero'
import NewCollections from "../components/NewCollections/NewCollections";
import NewsLetter from "../components/NewsLetter/NewsLetter";
// import ProductDisplay from "../components/ProductDisplay/ProductDisplay";
// import Product from "./Product";
// import LoginSignup from "./LoginSignup";
export default function Shop(){
    return(
        <div>
            <Hero/>
            <Popular/>
            <Offers/>
            <NewCollections/>
            <NewsLetter/>  
             
         
            {/* <ProductDisplay/> */}
            {/* <LoginSignup/> */}
        </div>
    )
}