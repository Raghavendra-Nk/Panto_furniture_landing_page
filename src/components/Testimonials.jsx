import React from 'react';
import './Testimonials.css';
import { FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import avatar1 from '../assets/avatar_1.png';
import avatar2 from '../assets/avatar_2.png';
import avatar3 from '../assets/avatar_3.png';
import bangUpinCover from '../assets/bang_upin_cover.jpg';
import material2 from '../assets/material_2_real.jpg';
import material1 from '../assets/material_1_real.jpg';

const testimonialsData = [
    {
        id: 1,
        name: 'Bang Upin',
        role: 'Pedagang Asongan',
        text: '“Terimakasih banyak, kini ruang tamu saya menjadi lebih mewah dan terlihat mahal“',
        avatar: avatar1,
        cover: bangUpinCover,
        rating: 5
    },
    {
        id: 2,
        name: 'Ibuk Sukijan',
        role: 'Ibu Rumah Tangga',
        text: '“Makasih Panto, aku sekarang berasa tinggal di apartement karena barang-barang yang terlihat mewah“',
        avatar: avatar2,
        cover: material2,
        rating: 5
    },
    {
        id: 3,
        name: 'Mpok Ina',
        role: 'Karyawan Swasta',
        text: '“Sangat sangat puas sama panto, pelayanan ramah dan barangnya juga bagus bagus“',
        avatar: avatar3,
        cover: material1,
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section className="section-padding container">
            <div className="testimonials-section">
                <motion.span
                    className="testimonials-subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    TESTIMONIALS
                </motion.span>
                <motion.h2
                    className="testimonials-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    Our Client Reviews
                </motion.h2>

                <div className="testimonials-grid">
                    {testimonialsData.map((item, index) => (
                        <motion.div
                            className="testimonial-card-wrapper"
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <div
                                className="testimonial-bg"
                                style={{ backgroundImage: `url(${item.cover})` }}
                            ></div>

                            <div className="testimonial-overlay-card">
                                <div className="testimonial-avatar-wrapper">
                                    <img src={item.avatar} alt={item.name} className="testimonial-avatar" />
                                </div>
                                <h3 className="testimonial-name">{item.name}</h3>
                                <p className="testimonial-role">{item.role}</p>
                                <p className="testimonial-text">{item.text}</p>
                                <div className="testimonial-rating">
                                    {[...Array(item.rating)].map((_, i) => (
                                        <FiStar key={i} fill="var(--color-star)" stroke="none" />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
