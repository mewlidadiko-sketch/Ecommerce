import React from "react";
import './Css/LoginSignup.css'
export default function LoginSignup(){
    return(
        <div className=" loginSignup">
            <div className="loginSignup-container">
                <h1>Sign Up</h1>
                <div className="loginSignup-fields">
                    <input type="text" placeholder="Your Name" />
                    <input type="email" placeholder="Email Address" />
                    <input type="password" placeholder="Add Password" />
                </div>
                <button>Continue</button>
                <p className="loginSignup-login"  >Already have an account? <span>Login here</span></p>
                <div className="loginSignup-agree">
                    <input type="checkbox" name='' id='' />
                    <p>By continuing, i agree to the terms of use & privacy policy </p>
                </div>
            </div>
        </div>
    )
}