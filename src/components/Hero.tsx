import { useState, useEffect } from 'react';
import './css/Hero.css';

const Hero = () => {
    const [visibleLines, setVisibleLines] = useState(0);

    // Typing animation for code lines
    useEffect(() => {
        const timer = setInterval(() => {
            setVisibleLines(prev => prev < 4 ? prev + 1 : prev);
        }, 400);
        return () => clearInterval(timer);
    }, []);

    // Smooth scroll function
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

    const codeLines = [
        { text: 'Initializing AI Engine...', type: 'info', color: 'blue' },
        { text: 'Neural weights loaded.', type: 'success', color: 'green' },
        { text: 'Optimizing React 19 builds.', type: 'info', color: 'blue' },
        { text: 'System online at 12ms latency.', type: 'ready', color: 'purple' }
    ];

    return (
        <section className="hero-container" aria-label="Hero section">
            <div className="hero-content-wrapper">
                <div className="hero-grid">
                    {/* Left Side: Content */}
                    <div className="hero-left">
                        <div className="status-pill" role="status" aria-live="polite">
                            <span className="dot" aria-hidden="true"></span>
                            <span>Available for Projects</span>
                        </div>

                        <h1>
                            Engineering <br />
                            <span className="highlight">Digital Precision</span>
                        </h1>

                        <p className="hero-description">
                            We build high-performance web applications by bridging the gap
                            between advanced AI infrastructure and intuitive user interface design.
                            No templates. No fluff. Just code.
                        </p>

                        <div className="hero-btns">
                            <button
                                onClick={() => scrollToSection('projects')}
                                className="btn-main"
                                aria-label="View our architecture projects"
                            >
                                View Architecture
                            </button>
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="btn-link"
                                aria-label="Schedule a consultation call"
                            >
                                Schedule a Call <span aria-hidden="true">→</span>
                            </button>
                        </div>

                        <div className="social-proof-strip">
                            <span className="social-proof-label">// TRUSTED_BY_ELITE_ENGINEERING_TEAMS</span>
                            <div className="logos-container">
                                <div className="logo-item" title="Vercel">
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="brand-logo-svg" aria-hidden="true"><path d="m12 1.608 12 20.784H0Z" /></svg>
                                    <span>Vercel</span>
                                </div>
                                <div className="logo-item" title="Supabase">
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="brand-logo-svg" aria-hidden="true"><path d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z" /></svg>
                                    <span>Supabase</span>
                                </div>
                                <div className="logo-item" title="Rive">
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="brand-logo-svg" aria-hidden="true"><path d="M.643 1.475c0 .814.668 1.475 1.49 1.475H14.49c1.408 0 2.568.43 3.48 1.29.91.861 1.366 1.967 1.366 3.32 0 1.25-.456 2.274-1.367 3.072-.911.78-2.07 1.168-3.479 1.168H9.12c-.824 0-1.491.66-1.491 1.475 0 .815.667 1.475 1.491 1.475h5.93l5.342 8.482c.332.512.797.768 1.398.768.663 0 1.129-.256 1.398-.768.269-.533.217-1.096-.155-1.69l-4.753-7.56c1.284-.574 2.299-1.414 3.044-2.52.746-1.127 1.119-2.427 1.119-3.902 0-1.496-.342-2.807-1.026-3.934-.662-1.127-1.594-2.008-2.795-2.643C17.42.327 16.044 0 14.49 0H2.134C1.311 0 .643.66.643 1.475Z" /></svg>
                                    <span>Rive</span>
                                </div>
                                <div className="logo-item" title="OpenAI">
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="brand-logo-svg" aria-hidden="true"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" /></svg>
                                    <span>OpenAI</span>
                                </div>
                                <div className="logo-item" title="LangChain">
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="brand-logo-svg" aria-hidden="true"><path d="M13.796 0a6.93 6.93 0 0 0-4.91 2.019L5.451 5.455l3.273 3.27 3.432-3.432a2.284 2.284 0 0 1 3.277 0 2.28 2.28 0 0 1 0 3.275L12 12.001l3.273 3.273 3.433-3.435c2.692-2.692 2.692-7.127 0-9.82A6.92 6.92 0 0 0 13.796 0m-5.07 8.728-3.433 3.434c-2.692 2.693-2.692 7.126 0 9.819A6.92 6.92 0 0 0 10.203 24a6.93 6.93 0 0 0 4.911-2.02l3.432-3.432-3.271-3.272-3.433 3.433a2.284 2.284 0 0 1-3.277 0 2.28 2.28 0 0 1 0-3.276L12 12z" /></svg>
                                    <span>LangChain</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Technical Visual */}
                    <div className="hero-right">
                        <div className="tech-card" role="img" aria-label="Terminal deployment log">
                            <div className="card-header">
                                <div className="window-dots" aria-hidden="true">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                                <div className="card-title">deployment_v2.log</div>
                            </div>
                            <div className="card-body">
                                {codeLines.map((line, index) => (
                                    <code
                                        key={index}
                                        className={`code-line ${visibleLines > index ? 'visible' : ''}`}
                                        style={{ animationDelay: `${index * 0.4}s` }}
                                    >
                                        <span className={`code-${line.color}`}>{line.type}</span> {line.text}
                                    </code>
                                ))}
                            </div>
                        </div>
                        <div className="floating-stats" aria-label="Performance metric">
                            <div className="stat-item">
                                <span className="label">Performance</span>
                                <span className="value">99.9%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background Grid Texture */}
            <div className="grid-overlay" aria-hidden="true"></div>
        </section>
    );
};

export default Hero;