import React, { useState, useEffect } from 'react';
import './Header.css';
import { FiShoppingBag, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY;
            if (offset > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const navLinks = [
        { name: 'Furniture', hasDropdown: true },
        { name: 'Shop', hasDropdown: false },
        { name: 'About Us', hasDropdown: false },
        { name: 'Contact', hasDropdown: false },
    ];

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <a href="/" className="logo">Panto</a>

                {/* Desktop Menu */}
                <nav className="nav-menu d-none d-md-flex" style={{ display: window.innerWidth > 768 ? 'flex' : 'none' }}>
                    {navLinks.map((link, index) => (
                        <a href={`#${link.name.toLowerCase().replace(' ', '-')}`} className="nav-link" key={index}>
                            {link.name} {link.hasDropdown && <FiChevronDown style={{ fontSize: '0.8em', marginTop: '2px' }} />}
                        </a>
                    ))}
                </nav>

                <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button className="cart-btn">
                        <FiShoppingBag />
                        <span className="cart-badge">0</span>
                    </button>

                    <button className="mobile-toggle" onClick={toggleMenu}>
                        {isMenuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            className="mobile-menu-overlay"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                            style={{
                                position: 'fixed',
                                top: 0,
                                right: 0,
                                width: '70%',
                                maxWidth: '300px',
                                height: '100vh',
                                background: '#fff',
                                boxShadow: '-5px 0 15px rgba(0,0,0,0.1)',
                                padding: '80px 40px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '24px',
                                zIndex: 1000
                            }}
                        >
                            {navLinks.map((link, index) => (
                                <a
                                    href={`#${link.name.toLowerCase().replace(' ', '-')}`}
                                    className="nav-link"
                                    key={index}
                                    onClick={() => setIsMenuOpen(false)}
                                    style={{ color: 'var(--color-primary)', fontSize: '18px' }}
                                >
                                    {link.name} {link.hasDropdown && <FiChevronDown />}
                                </a>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Backdrop for mobile menu */}
                {isMenuOpen && (
                    <div
                        onClick={() => setIsMenuOpen(false)}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100vh',
                            background: 'rgba(0,0,0,0.4)',
                            zIndex: 999
                        }}
                    />
                )}
            </div>
        </header>
    );
};

export default Header;
