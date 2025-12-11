import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <span className="header-logo">Sri Parlor</span>
           <nav className="header-nav">
            <a href="/">Home</a>
            <a href="/services">Services</a>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
            </nav>
        </header>
    );
};

export default Header;