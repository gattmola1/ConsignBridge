import React from 'react';
import Button from './ui/Button';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content grid">
                    <div className="footer-brand">
                        <h2 className="footer-logo">ConsignBridge.</h2>
                        <p className="footer-tagline">The digital infrastructure for physical luxury.</p>
                    </div>

                    <div className="footer-form-wrapper">
                        <h3 className="form-title">Apply for a Site Visit</h3>
                        <form className="lead-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <input type="email" placeholder="Enter your email" className="form-input" required />
                                <Button variant="primary" className="form-btn">
                                    Request Access
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom flex justify-between items-center">
                    <p className="copyright">© 2026 ConsignBridge Inc.</p>
                    <div className="footer-links">
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
