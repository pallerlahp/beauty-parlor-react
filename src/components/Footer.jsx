import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css'; // Assuming you might want to add styles for the footer

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} Beauty Parlor. All rights reserved.</p>
                <ul className="footer-links">
                    <li><Link to="/services">Services</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
            </div>
        </footer>
    );
};

export default Footer;