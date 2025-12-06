import React, { useState } from 'react';
import './Products.css';
import { FiPlus, FiArrowRight, FiStar } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import chair1 from '../assets/chair_1.png';
import anjayChair from '../assets/anjay_chair_real.jpg';
import baltsarChair from '../assets/baltsar_chair_real.jpg';
import chair4 from '../assets/chair_4.png';

const productsData = [
    {
        id: 1,
        category: 'Chair',
        name: 'Sakarias Armchair',
        price: 392,
        rating: 5,
        image: chair1,
    },
    {
        id: 2,
        category: 'Chair',
        name: 'Baltsar Chair',
        price: 299,
        rating: 5,
        image: baltsarChair,
    },
    {
        id: 3,
        category: 'Chair',
        name: 'Anjay Chair',
        price: 519,
        rating: 5,
        image: anjayChair,
    },
    {
        id: 4,
        category: 'Chair',
        name: 'Nyantuy Chair',
        price: 921,
        rating: 5,
        image: chair4,
    },
];

const Products = () => {
    const [activeTab, setActiveTab] = useState('Chair');
    const tabs = ['Chair', 'Beds', 'Sofa', 'Lamp'];

    return (
        <section className="section-padding products-section">
            <div className="container">
                <motion.h2
                    className="products-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Best Selling Product
                </motion.h2>

                <motion.div
                    className="products-tabs"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </motion.div>

                <motion.div
                    className="products-grid"
                    layout // Enables smooth layout changes between tabs
                >
                    {productsData.map((product, index) => (
                        <motion.div
                            className="product-card"
                            key={product.id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                        >
                            <div className="product-image-wrapper">
                                <img src={product.image} alt={product.name} className="product-image" />
                            </div>

                            <div className="product-info">
                                <span className="product-category">{product.category}</span>
                                <h3 className="product-name">{product.name}</h3>

                                <div className="product-stars">
                                    {[...Array(product.rating)].map((_, i) => (
                                        <FiStar key={i} fill="var(--color-star)" stroke="none" style={{ marginRight: '4px' }} />
                                    ))}
                                </div>

                                <div className="product-footer">
                                    <span className="product-price"><sup>$</sup>{product.price}</span>
                                    <button className="add-btn">
                                        <FiPlus />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    <a href="#view-all" className="view-all-link">
                        View All <FiArrowRight />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Products;
