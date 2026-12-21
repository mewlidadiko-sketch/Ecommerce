import React, { useContext, useState } from "react"
import "./Navbar.css"
// import logo from '../Assets/logo.png'
import cart_icon from '../Assets/cart_icon.png'
import { Link } from "react-router-dom";
import { ShopContext } from "../../context/ShopContext";
 function Navbar(){
    const[menu,setmenu]=useState("shope");
    const{getTotalCartItems}=useContext(ShopContext);
    return(
        <div className="navbar">
             <div className="nav-logo">
                 {/* <img src={logo} alt="" /> */}
                 <p> <span>SH</span>OPPER</p>
             </div>
             <ul className="nav-menu">
                     <li onClick={()=>{setmenu("shope")}}><Link  style={{textDecoration:'none' }} to="/" >shope  </Link> {menu==="shope"?<hr/>:<></>} </li>
                     <li onClick={()=>{setmenu("mens")}}><Link   style={{textDecoration:'none' }} to="/mens"> men</Link> {menu==="mens"?<hr/>:<></> }</li>
                     <li onClick={()=>{setmenu("womens")}}><Link style={{textDecoration:'none' }} to="/womens">women</Link>  {menu==="womens"?<hr/>:<></> }</li>
                     <li onClick={()=>{setmenu("kids")}}><Link   style={{textDecoration:'none' }} to="/kids">kids</Link>{menu==="kids"?<hr/>:<></> }</li>
                 </ul>
                 <div className="nav-login-icon">
                     <Link to="/login"><button>Login</button></Link> 
                    <Link to="/cart"> <img  src={cart_icon} alt=""/></Link>
                     <div className="nav-cart-count">{getTotalCartItems()}</div>
                 </div>

        </div>
    )
    
}
export default Navbar;