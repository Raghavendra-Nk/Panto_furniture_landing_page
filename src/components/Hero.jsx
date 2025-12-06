import React from 'react';
import './Hero.css';
import heroBg from '../assets/material_1_real.jpg';
import { FiSearch } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
            {/* Decorative overlay if needed, usually image is enough */}

            <div className="hero-content">
                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    Make Your Interior More <br />
                    Minimalistic & Modern
                </motion.h1>

                <motion.p
                    className="hero-subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    Turn your room with panto into a lot more minimalist <br />
                    and modern with ease and speed
                </motion.p>

                <motion.div
                    className="search-bar"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <input
                        type="text"
                        placeholder="Search furniture"
                        className="search-input"
                    />
                    <button className="search-btn">
                        <FiSearch />
                    </button>
                </motion.div>
            </div>

            {/* Interactive Dots */}
            <motion.div
                className="info-dot dot-1 active"
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1 }}
            >
                <div className="dot-center"></div>
                <div className="dot-popover">
                    <span className="color-option selected" style={{ backgroundColor: '#E58411' }}></span>
                    <span className="color-option" style={{ backgroundColor: '#00D1FF' }}></span> {/* Blueish */}
                    <span className="color-option" style={{ backgroundColor: '#1E1E1E' }}></span> {/* Black/Dark */}
                </div>
            </motion.div>
            <motion.div
                className="info-dot dot-2"
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2 }}
            ><div className="dot-center"></div></motion.div>
            <motion.div
                className="info-dot dot-3"
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.4 }}
            ><div className="dot-center"></div></motion.div>
            <motion.div
                className="info-dot dot-4"
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.6 }}
            ><div className="dot-center"></div></motion.div>
        </section>
    );
};

export default Hero;
