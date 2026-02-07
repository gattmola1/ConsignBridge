import React, { useState, useEffect } from 'react';
import Button from './ui/Button';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container flex justify-between items-center">
                <div className="logo">ConsignBridge.</div>
                <div className="nav-links flex items-center">
                    <a href="#how-it-works">How It Works</a>
                    <a href="#pricing">Pricing</a>
                    <Button variant="primary" style={{ marginLeft: '1.5rem', padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>
                        Get Started
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
