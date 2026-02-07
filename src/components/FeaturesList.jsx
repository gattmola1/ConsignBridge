import React, { useEffect, useRef } from 'react';
import './FeaturesList.css';

const features = [
    {
        title: "Professional Photography",
        desc: "4+ angles, studio lighting, and color correction for every item.",
        icon: "📸"
    },
    {
        title: "Multi-channel Sync",
        desc: "One listing, everywhere. Cross-post to eBay, Shopify, and Instagram instantly.",
        icon: "🔄"
    },
    {
        title: "Pre-paid Logistics",
        desc: "Unlimted shipping labels sent directly to your inbox.",
        icon: "📦"
    },
    {
        title: "Transparent Payouts",
        desc: "Clean 80/20 revenue split with weekly direct deposits.",
        icon: "💸"
    }
];

const FeaturesList = () => {
    const listRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (listRef.current) {
            observer.observe(listRef.current);
        }
        return () => observer.disconnect();
    }, []);

    return (
        <section className="features-section" ref={listRef}>
            <div className="container">
                <h2 className="section-title text-center fade-in-up">Logistics, Handled.</h2>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-item fade-in-up" style={{ transitionDelay: `${index * 0.1}s` }}>
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesList;
