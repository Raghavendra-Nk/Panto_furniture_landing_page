import React from 'react';
import './Materials.css';
import { FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';
import material1 from '../assets/material_1_real.jpg';
import material2 from '../assets/material_2_real.jpg';
import material3 from '../assets/material_3.png';

const Materials = () => {
    return (
        <section className="section-padding container">
            <div className="materials-section">
                <div className="materials-content">
                    <motion.span
                        className="materials-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        MATERIALS
                    </motion.span>
                    <motion.h2
                        className="materials-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        Very Serious Materials <br />For Making Furniture
                    </motion.h2>
                    <motion.p
                        className="materials-text"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        Because Panto was very serious about designing furniture for our environment, using a very expensive and famous capital but at a relatively low price.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <a href="#" className="materials-link">
                            More Info <FiArrowRight />
                        </a>
                    </motion.div>
                </div>

                <div className="materials-images">
                    <motion.img
                        src={material1} alt="Material 1" className="materials-img-1"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    />
                    <motion.img
                        src={material2} alt="Material 2" className="materials-img-2"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    />
                    <motion.img
                        src={material3} alt="Material 3" className="materials-img-3"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    />
                </div>
            </div>
        </section>
    );
};

export default Materials;
