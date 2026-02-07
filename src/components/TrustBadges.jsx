import React from 'react';
import './TrustBadges.css';

const badges = [
    "Certified Authenticity",
    "Secure Logistics",
    "White Glove Service"
];

const TrustBadges = () => {
    return (
        <section className="trust-badges-section">
            <div className="container flex justify-between items-center badge-container">
                {badges.map((badge, index) => (
                    <div key={index} className="trust-badge">
                        <div className="badge-ring"></div>
                        <span className="badge-text">{badge}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TrustBadges;
