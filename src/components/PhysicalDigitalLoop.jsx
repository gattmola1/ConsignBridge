import React, { useState, useEffect } from 'react';
import './PhysicalDigitalLoop.css';

const PhysicalDigitalLoop = () => {
    const [phase, setPhase] = useState(0);
    // 0: Physical Item
    // 1: Scanning / Processing
    // 2: Digital Listing
    // 3: Sold
    // 4: Shipping Label

    useEffect(() => {
        const timer = setInterval(() => {
            setPhase((prev) => (prev + 1) % 5);
        }, 3000); // 3 seconds per phase
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="loop-section">
            <div className="container grid loop-grid">
                <div className="loop-text">
                    <h2 className="section-title fade-in-up">From Shelf to Sold, <br /><span className="italic-accent">Instantly.</span></h2>
                    <div className="steps-indicator">
                        {['In Store', 'Digitizing', 'Online', 'Sold', 'Shipped'].map((step, idx) => (
                            <div key={idx} className={`step-item ${idx === phase ? 'active' : ''}`}>
                                <span className="step-number">0{idx + 1}</span>
                                <span className="step-label">{step}</span>
                            </div>
                        ))}
                    </div>
                    {phase === 3 && (
                        <div className="shelf-sync-badge fade-in-up">
                            <span className="icon">📍</span>
                            <span className="text">Shelf-Sync: Aisle 3, Rack B</span>
                        </div>
                    )}
                </div>

                <div className="loop-visual-container">
                    <div className={`loop-card phase-${phase}`}>
                        {/* Phase 0: Physical Item */}
                        <div className="card-face face-physical">
                            <div className="item-image-placeholder">
                                <span className="emoji">👜</span>
                            </div>
                            <div className="tag-physical">
                                <span>Vintage Handbag</span>
                                <span>$2,400</span>
                            </div>
                        </div>

                        {/* Phase 2: Digital Listing */}
                        <div className="card-face face-digital">
                            <div className="browser-mockup">
                                <div className="browser-header">
                                    <span className="dot"></span><span className="dot"></span><span className="dot"></span>
                                </div>
                                <div className="digital-content">
                                    <div className="item-image-small">👜</div>
                                    <div className="item-details">
                                        <h4>Vintage Handbag</h4>
                                        <p className="price">$2,400</p>
                                        <button className="buy-btn">Add to Cart</button>
                                    </div>
                                </div>
                            </div>

                            {phase >= 3 && (
                                <div className="sold-overlay">
                                    <span className="sold-badge">SOLD</span>
                                </div>
                            )}

                            {phase === 4 && (
                                <div className="shipping-label">
                                    <div className="barcode">||||||||||||||||</div>
                                    <div className="label-text">PRIORITY MAIL</div>
                                    <div className="tracking">TRK: 9400 1000</div>
                                </div>
                            )}
                        </div>

                        {/* Scan Beam for transition */}
                        <div className="scan-beam"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PhysicalDigitalLoop;
