import React from "react";
import "./Hero.css";
// import hand_icon from "../Assets/hand_icon.png"
import arrow from "../Assets/arrow.png"
import hero_image from"../Assets/1730354584822.png" 
export default function Hero(){
    return(
        <div className="hero">
            <div className="hero-left">
                <h2>  NEW COLLECTIONS FOR EVERY ONE</h2>
                <div>
                    <div className="hero-hand-icon">
                        <p></p>
                        {/* <img src={hand_icon} alt="" /> */}
                    </div>
                    <p>GO TO SHOPPING</p>
                    {/* <p>for every one</p> */}
                </div>
                <div className="hero-latest-btn">
                    <p>GO</p>
                    <img src={arrow} alt="" srcset="" />
               </div> 

            </div>
            <div className="hero-right">
                <img src={hero_image} alt="" srcset="" />

            </div>
        </div>
    )
}