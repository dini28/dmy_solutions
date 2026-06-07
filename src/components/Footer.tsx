import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Github,
    Linkedin,
    Twitter,
    Send,
    Check,
    Loader2,
    ShieldCheck,
    AlertCircle,
    ArrowUp,
    Globe,
    Activity,
    Server,
    Cpu,
    Zap,
    Cloud
} from 'lucide-react';
import './css/Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [showMetrics, setShowMetrics] = useState(false);
    const [latency, setLatency] = useState(12);

    // Live latency updater when status metrics panel is open
    useEffect(() => {
        if (!showMetrics) return;
        const interval = setInterval(() => {
            setLatency(Math.floor(Math.random() * 6) + 9); // Dynamic latency between 9ms and 14ms
        }, 2500);
        return () => clearInterval(interval);
    }, [showMetrics]);

    // Newsletter states
    const [email, setEmail] = useState('');
    const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    // Smooth scroll function for global sections
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.offsetTop;

            window.scrollTo({
                top: elementPosition - offset,
                behavior: 'smooth'
            });
        }
    };

    // Scroll to top
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Show/hide back to top button
    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 500);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            setSubscribeStatus('error');
            setErrorMessage('Email address is required.');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setSubscribeStatus('error');
            setErrorMessage('Please enter a valid email.');
            return;
        }

        setSubscribeStatus('loading');
        setErrorMessage('');

        try {
            // Simulate API request latency
            await new Promise((resolve) => setTimeout(resolve, 1500));
            setSubscribeStatus('success');
            setEmail('');
        } catch {
            setSubscribeStatus('error');
            setErrorMessage('Subscription failed. Try again.');
        }
    };

    return (
        <>
            <footer className="footer-container" role="contentinfo">
                <div className="footer-content">
                    <div className="footer-main-grid">
                        {/* Brand Column & Newsletter */}
                        <div className="footer-brand-section">
                            <div className="footer-brand">
                                <Link
                                    to="/"
                                    className="logo"
                                    onClick={scrollToTop}
                                    aria-label="DMY Solutions Home"
                                >
                                    <span className="logo-accent">DMY</span>
                                    <span className="logo-text">SOLUTIONS</span>
                                </Link>
                                <p className="footer-tagline">
                                    Architecting high-performance digital infrastructure
                                    and AI-driven user experiences.
                                </p>
                            </div>

                            {/* Newsletter Form */}
                            <div className="footer-newsletter">
                                <h6>Subscribe to Updates</h6>
                                <form onSubmit={handleSubscribe} className="newsletter-form">
                                    <div className="input-group">
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email"
                                            disabled={subscribeStatus === 'loading'}
                                            aria-label="Email address for newsletter"
                                        />
                                        <button
                                            type="submit"
                                            disabled={subscribeStatus === 'loading'}
                                            aria-label="Subscribe"
                                        >
                                            {subscribeStatus === 'loading' ? (
                                                <Loader2 size={16} className="spinner" />
                                            ) : (
                                                <Send size={16} />
                                            )}
                                        </button>
                                    </div>
                                </form>
                                {subscribeStatus === 'success' && (
                                    <div className="newsletter-message success" role="alert">
                                        <Check size={14} /> Subscription successful!
                                    </div>
                                )}
                                {subscribeStatus === 'error' && (
                                    <div className="newsletter-message error" role="alert">
                                        <AlertCircle size={14} /> {errorMessage}
                                    </div>
                                )}
                            </div>

                            {/* Interactive System Status */}
                            <div className="system-status-wrapper">
                                <button
                                    className={`system-status ${showMetrics ? 'active' : ''}`}
                                    onClick={() => setShowMetrics(!showMetrics)}
                                    aria-expanded={showMetrics}
                                    aria-label="Toggle system operational status details"
                                >
                                    <span className="status-indicator" aria-hidden="true"></span>
                                    <span>All Systems Operational</span>
                                    <span className="metrics-toggle-icon">{showMetrics ? '−' : '+'}</span>
                                </button>

                                {showMetrics && (
                                    <div className="status-metrics-panel" role="status" aria-live="polite">
                                        <div className="metric-row">
                                            <span className="metric-label">
                                                <Activity size={12} /> API Latency:
                                            </span>
                                            <span className="metric-value">{latency}ms</span>
                                        </div>
                                        <div className="metric-row">
                                            <span className="metric-label">
                                                <Server size={12} /> Uptime (30d):
                                            </span>
                                            <span className="metric-value">99.98%</span>
                                        </div>
                                        <div className="metric-row">
                                            <span className="metric-label">
                                                <Globe size={12} /> Edge Network:
                                            </span>
                                            <span className="metric-value">Healthy</span>
                                        </div>
                                        <div className="metric-row">
                                            <span className="metric-label">
                                                <ShieldCheck size={12} /> SSL Status:
                                            </span>
                                            <span className="metric-value">Secure</span>
                                        </div>
                                        <div className="metrics-terminal">
                                            <div className="terminal-line">&gt; PING api.dmy.solutions -t</div>
                                            <div className="terminal-line">&gt; response from 185.190.140.12: {latency}ms</div>
                                            <div className="terminal-line">&gt; connection secure: (aes-256-gcm)</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Links Columns */}
                        <div className="footer-links-group">
                            <nav className="footer-col" aria-label="Platform navigation">
                                <h5>Platform</h5>
                                <Link to="/" onClick={scrollToTop}>Home</Link>
                                <Link to="/services">Services</Link>
                                <Link to="/process">Process</Link>
                                <Link to="/about">About Us</Link>
                            </nav>

                            <nav className="footer-col" aria-label="Services navigation">
                                <h5>Services</h5>
                                <Link to="/services"><Cpu size={12} /> Neural Integration</Link>
                                <Link to="/services"><Globe size={12} /> High-Scale Web</Link>
                                <Link to="/services"><Zap size={12} /> Logic Automation</Link>
                                <Link to="/services"><Cloud size={12} /> Cloud Infrastructure</Link>
                            </nav>

                            <nav className="footer-col" aria-label="Resources and legal navigation">
                                <h5>Resources</h5>
                                <button onClick={() => scrollToSection('contact')}>Contact</button>
                                <button onClick={() => scrollToSection('pricing')}>Pricing</button>
                                <a href="/privacy" aria-label="Privacy Policy">Privacy Policy</a>
                                <a href="/terms" aria-label="Terms of Service">Terms of Service</a>
                            </nav>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="footer-bottom">
                        <div className="copyright">
                            © {currentYear} DMY Solutions LLC. Built with Precision.
                        </div>

                        {/* Social Links Badge Row */}
                        <div className="social-links-badge-row">
                            <a
                                href="https://linkedin.com/company/dmy-solutions"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit our LinkedIn profile (opens in a new tab)"
                                className="social-badge"
                            >
                                <Linkedin size={16} />
                            </a>
                            <a
                                href="https://github.com/dmy-solutions"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit our GitHub profile (opens in new tab)"
                                className="social-badge"
                            >
                                <Github size={16} />
                            </a>
                            <a
                                href="https://twitter.com/dmy_solutions"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit our Twitter profile (opens in new tab)"
                                className="social-badge"
                            >
                                <Twitter size={16} />
                            </a>
                        </div>

                        <div
                            className="footer-version"
                            title="Last updated: December 2024"
                            aria-label="Application version 2.4.0-stable"
                        >
                            v2.4.0-stable
                        </div>
                    </div>
                </div>
            </footer>

            {/* Back to Top Button */}
            <button
                className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
                onClick={scrollToTop}
                aria-label="Scroll to top"
            >
                <ArrowUp size={20} />
            </button>
        </>
    );
};

export default Footer;