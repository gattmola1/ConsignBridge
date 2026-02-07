import React, { useEffect, useRef } from 'react';
import Button from './ui/Button';
import './Hero.css';

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (heroRef.current) {
            observer.observe(heroRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section className="hero" ref={heroRef}>
            <div className="container hero-content text-center">
                <h1 className="hero-title fade-in-up">
                    Your showroom, <span className="italic-accent">digitized.</span>
                </h1>
                <p className="hero-subtext fade-in-up delay-1">
                    The white-glove service for consignment stores. We photograph, list, and manage your inventory online for a 20% commission. You focus on the floor; we handle the internet.
                </p>
                <div className="hero-cta fade-in-up delay-2">
                    <Button variant="glass">Book an Inventory Audit</Button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
