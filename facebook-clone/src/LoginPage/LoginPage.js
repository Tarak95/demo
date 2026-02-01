import React from "react";
import './LoginPage.css';
import { Link } from 'react-router-dom';

function LoginPage() {
    return (
        <div className="Login">
            {/* বাম দিকের ফেসবুক লোগো এবং টেক্সট */}
            <div className="facebook">
                <div className="facebooktext">facebook</div>
                <div className="title">
                    Facebook helps you connect and share with the people in your life.
                </div>
            </div>

            {/* ডান দিকের প্যানেল (সাদা বক্স + নিচের লেখা) */}
            <div className="right-panel">
                <div className="LoginContainer">
                    <div className="Logindetails">
                        <input type="email" placeholder="Email address or phone number" />
                        <input type="password" placeholder="Password" />
                        <button className="btn">
                            <Link to='/'>Log In</Link>
                        </button>
                        <div className="forget">
                            <a href="#">Forgotten password?</a>
                        </div>
                    </div>
                    
                    <button className="btns">
                        Create new account
                    </button>
                </div>

                <div className="page">
                    <a href="#"><b>Create a Page</b></a> for a celebrity, brand or business.
                </div>
            </div>
        </div>
    );
}

export default LoginPage;