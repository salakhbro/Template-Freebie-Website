import React from 'react'
import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import Visa from '../../assets/images/Visa.png'
import Mastercard from '../../assets/images/Mastercard.png'
import Paypal from '../../assets/images/Paypal.png'
import Pay from '../../assets/images/Pay.png'
import gPay from '../../assets/images/G Pay.png'
import '../../assets/style/Footer.css'

function Footer() {
    return (
        <footer className="footer-container">
            <div className="newsletter-section">
                <div className="newsletter-content">
                    <h2 className="newsletter-title">STAY UP TO DATE ABOUT OUR LATEST OFFERS</h2>
                    <div className="newsletter-inputs">
                        <div className="input-with-icon">
                            <span className="email-icon" style={{color:"#000"}}>✉</span>
                            <input type="email" placeholder="Enter your email address" style={{color:"#000"}}/>
                        </div>
                        <button className="subscribe-btn">Subscribe to Newsletter</button>
                    </div>
                </div>
            </div>

            <div className="footer-main">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h1 className="footer-logo">SHOP.CO</h1>
                        <p className="brand-desc">
                            We have clothes that suits your style and which you’re proud to wear. From women to men.
                        </p>
                        <div className="social-links">
                            <div className="twit-ter">
                                <FaTwitter className='social-icon twitter' />
                            </div>
                            <div className='face-book'>
                                <FaFacebookF className='social-icon facebook' />
                            </div>
                            <div className='inst-agram'>
                                <FaInstagram className='social-icon instagram' />
                            </div>
                            <div className='git-hub'>
                                <FaGithub className='social-icon github' />
                            </div>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>COMPANY</h4>
                        <ul>
                            <li>About</li>
                            <li>Features</li>
                            <li>Works</li>
                            <li>Career</li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>HELP</h4>
                        <ul>
                            <li>Customer Support</li>
                            <li>Delivery Details</li>
                            <li>Terms & Conditions</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>FAQ</h4>
                        <ul>
                            <li>Account</li>
                            <li>Manage Deliveries</li>
                            <li>Orders</li>
                            <li>Payments</li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>RESOURCES</h4>
                        <ul>
                            <li>Free eBooks</li>
                            <li>Development Tutorial</li>
                            <li>How to - Blog</li>
                            <li>Youtube Playlist</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="copyright">Shop.co © 2000-2023, All Rights Reserved</p>
                    <div className="payment-methods">
                        <img src={Visa} alt="" className='payment-card'/>
                        <img src={Mastercard} alt="Mactercard" className='payment-card'/>
                        <img src={Paypal} alt="Paypal" className="payment-card"/>
                        <img src={Pay} alt="Pay" className="payment-card"/>
                        <img src={gPay} alt="gPay" className="payment-card"/>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer