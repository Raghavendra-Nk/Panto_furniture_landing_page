import React from 'react';
import './Experiences.css';
import { FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';
import experienceBg from '../assets/hero_bg_real.jpg';

const Experiences = () => {
    return (
        <section className="section-padding container">
            <div className="experiences-section">
                <motion.div
                    className="experiences-image-wrapper"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <img src={experienceBg} alt="Modern Interior" className="experiences-image" />
                </motion.div>

                <div className="experiences-content">
                    <motion.span
                        className="experiences-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        EXPERIENCES
                    </motion.span>
                    <motion.h2
                        className="experiences-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        We Provide You The <br />Best Experience
                    </motion.h2>
                    <motion.p
                        className="experiences-text"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        You don't have to worry about the result because all of these interiors are made by people who are professionals in their fields with an elegant and luxurious style and with premium quality materials.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <a href="#" className="experiences-link">
                            More Info <FiArrowRight />
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Experiences;
