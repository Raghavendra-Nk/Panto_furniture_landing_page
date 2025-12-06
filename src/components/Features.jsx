import React from 'react';
import './Features.css';
import { FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';

const featuresData = [
    {
        title: 'Luxury facilities',
        text: 'The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.',
    },
    {
        title: 'Affordable Price',
        text: 'You can get a workspace of the highst quality at an affordable price and still enjoy the facilities that are oly here.',
    },
    {
        title: 'Many Choices',
        text: 'We provide many unique work space choices so that you can choose the workspace to your liking.',
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Features = () => {
    return (
        <section className="section-padding container">
            <motion.div
                className="features-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
            >
                <div className="features-header">
                    <motion.h2
                        className="features-title"
                        variants={itemVariants}
                    >
                        Why <br /> Choosing Us
                    </motion.h2>
                </div>

                <div className="features-grid">
                    {featuresData.map((feature, index) => (
                        <motion.div
                            className="feature-card"
                            key={index}
                            variants={itemVariants}
                        >
                            <h3>{feature.title}</h3>
                            <p>{feature.text}</p>
                            <a href="#" className="feature-link">
                                More Info <FiArrowRight />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Features;
