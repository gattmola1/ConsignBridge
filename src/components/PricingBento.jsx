import React from 'react';
import Button from './ui/Button';
import './PricingBento.css';

const PricingBento = () => {
    return (
        <section id="pricing" className="pricing-section">
            <div className="container">
                <div className="pricing-grid">
                    {/* Card A: Starter */}
                    <div className="pricing-card card-starter">
                        <h3 className="card-title">Starter</h3>
                        <p className="card-description">For boutiques with under 100 items.</p>
                        <div className="price-tag">
                            <span className="amount">0</span>
                            <span className="period">Upfront Cost</span>
                        </div>
                        <ul className="feature-list">
                            <li>20% Commission</li>
                            <li>Basic Digital Listing</li>
                            <li>Standard Logistics</li>
                        </ul>
                        <div className="card-action">
                            <Button variant="outline">Start Now</Button>
                        </div>
                    </div>

                    {/* Card B: Enterprise */}
                    <div className="pricing-card card-enterprise">
                        <h3 className="card-title text-light">Enterprise</h3>
                        <p className="card-description text-light-dim">For high-volume stores needing full-floor digitization.</p>
                        <div className="price-tag text-light">
                            <span className="currency">$</span>
                            <span className="amount">4,000</span>
                            <span className="period">Retainer</span>
                        </div>
                        <p className="sub-note text-light-dim">*Premium Infrastructure Fee</p>
                        <ul className="feature-list text-light">
                            <li>20% Commission</li>
                            <li>Custom SKU Mapping</li>
                            <li>Priority Logistics</li>
                            <li>Dedicated Account Manager</li>
                        </ul>
                        <div className="card-action">
                            <Button variant="primary" style={{ backgroundColor: '#F9F9F9', color: '#121212' }}>
                                Contact Sales
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PricingBento;
