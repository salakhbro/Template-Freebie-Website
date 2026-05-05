import React, { useState } from 'react';
import '../../assets/style/Header.css';
import { FaXmark, FaCartShopping, FaCircleUser } from "react-icons/fa6";
import { Link, useNavigate } from 'react-router-dom';

function Header() {
    
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState("");

    const handleChange = (event) => {
        const value = event.target.value;
        setSelectedCategory(value);

        if (value) {
            navigate(value);
        }
    };

    return (
        <div className="header-jsx">
            <div className="sign-up-now-header">
                <h4>
                    Sign up and get 20% off to your first order.{" "}
                    <Link to="/signup">Sign Up Now</Link>
                </h4>
                <div className='header-eks'>
                    <FaXmark className="icon" style={{ cursor: "pointer" }} />
                </div>
            </div>

            <header className="header">
                <h1 onClick={() => navigate("/")} className='logo' style={{ cursor: "pointer" }}>
                    Shop.co
                </h1>

                <nav className="nav">
                    <select
                        value={selectedCategory}
                        onChange={handleChange}
                        className='select'
                        style={{ color: "#282222" }}
                    >
                        <option value="">Shop</option>
                        <option value="/category">Categories</option>
                    </select>

                    <ul className="header-ul">
                        <li><Link to="/product">On Sale</Link></li>
                        <li><Link to="/category">New Arrivals</Link></li>
                        <li><Link to="/brands">Brands</Link></li>
                    </ul>
                </nav>

                <input
                    type="search"
                    placeholder='Search for products...'
                    className='search'
                    style={{ color: "#000" }}
                />

                <div className='header-icon'>
                    <Link to="/cart">
                        <FaCartShopping className='shop-icon' />
                    </Link>
                    <FaCircleUser className='shop-icon' style={{ cursor: "pointer" }} />
                </div>
            </header>
        </div>
    );
}

export default Header;