import React from 'react';
import './Footer.css';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';

const Footer = () => {
    return (
        <footer className="footer container">
            <div className="footer-top">
                <div className="footer-brand">
                    <a href="#" className="footer-logo">Panto</a>
                    <p className="footer-desc">
                        The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.
                    </p>
                </div>

                <div className="footer-links-group">
                    <div className="footer-column">
                        <h4>Services</h4>
                        <ul>
                            <li><a href="#">Email Marketing</a></li>
                            <li><a href="#">Campaigns</a></li>
                            <li><a href="#">Branding</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Furniture</h4>
                        <ul>
                            <li><a href="#">Beds</a></li>
                            <li><a href="#">Chair</a></li>
                            <li><a href="#">All</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Follow Us</h4>
                        <ul>
                            <li>
                                <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <FiFacebook /> Facebook
                                </a>
                            </li>
                            <li>
                                <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <FiTwitter /> Twitter
                                </a>
                            </li>
                            <li>
                                <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <FiInstagram /> Instagram
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>Copyright © 2021</p>
                <div className="footer-bottom-links">
                    <a href="#">Terms & Conditions</a>
                    <a href="#">Privacy Policy</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
