
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './css/Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    
    // Theme state initialized from localStorage
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('theme') || 'dark';
    });

    // Synchronize theme state with the html element attribute
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    };

    // Throttled scroll handler for performance
    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setScrolled(window.scrollY > 20);
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Derive active section directly from location pathname for router links
    const location = useLocation();
    const activeSection = location.pathname === '/' ? 'home' : location.pathname.substring(1);

    // Fixed scroll calculation
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.offsetTop;

            window.scrollTo({
                top: elementPosition - offset,
                behavior: 'smooth'
            });

            // Close mobile menu after navigation
            setMobileMenuOpen(false);
        }
    };

    // Close mobile menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (mobileMenuOpen && !target.closest('.navbar')) {
                setMobileMenuOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [mobileMenuOpen]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
            <div className="navbar-container">
                {/* Brand Logo - Left */}
                <Link
                    to="/"
                    className="logo"
                    onClick={(e) => {
                        if (location.pathname === '/') {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                    }}
                    aria-label="Return to home"
                >
                    <span className="logo-accent">DMY</span>
                    <span className="logo-text">SOLUTIONS</span>
                </Link>

                {/* Navigation Links - Center */}
                <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                    <Link
                        to="/about"
                        className={`nav-item ${activeSection === 'about' ? 'active' : ''}`}
                        aria-label="Navigate to About page"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        About
                    </Link>
                    <Link
                        to="/services"
                        className={`nav-item ${activeSection === 'services' ? 'active' : ''}`}
                        aria-label="Navigate to Services page"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Services
                    </Link>
                    <Link
                        to="/process"
                        className={`nav-item ${activeSection === 'process' ? 'active' : ''}`}
                        aria-label="Navigate to Process page"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Process
                    </Link>

                    {/* Mobile-only CTA */}
                    <button
                        onClick={() => scrollToSection('contact')}
                        className="btn-nav-primary mobile-only"
                    >
                        Start Project
                    </button>
                </div>

                {/* Right Side - Action Button */}
                <div className="nav-actions">
                    {/* Theme Toggle Switch */}
                    <button
                        className="btn-theme-toggle"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                    >
                        <div className={`theme-icon-wrapper ${theme}`}>
                            <svg className="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="5"></circle>
                                <line x1="12" y1="1" x2="12" y2="3"></line>
                                <line x1="12" y1="21" x2="12" y2="23"></line>
                                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                                <line x1="1" y1="12" x2="3" y2="12"></line>
                                <line x1="21" y1="12" x2="23" y2="12"></line>
                                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                            </svg>
                            <svg className="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                            </svg>
                        </div>
                    </button>

                    <button
                        onClick={() => scrollToSection('contact')}
                        className="btn-nav-primary desktop-only"
                    >
                        Start Project
                    </button>

                    {/* Hamburger Menu */}
                    <button
                        className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={mobileMenuOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;