import { useState, useEffect, useRef } from 'react';
import { Send, Check, Loader2, AlertCircle } from 'lucide-react';
import './css/Newsletter.css';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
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
        <section
            id="newsletter"
            className={`newsletter-section ${isVisible ? 'visible' : ''}`}
            ref={sectionRef}
            aria-labelledby="newsletter-heading"
        >
            <div className="newsletter-container">
                <div className="newsletter-card">
                    <div className="newsletter-glow" aria-hidden="true"></div>
                    <span className="mono-label" aria-label="Section label: Updates">// STAY_CONNECTED</span>
                    <h2 id="newsletter-heading">Get Scoped Updates</h2>
                    <p className="newsletter-description">
                        Subscribe to our technical blueprint updates, neural architecture release notes, and engineering insights.
                    </p>

                    <form onSubmit={handleSubscribe} className="newsletter-form">
                        <div className="input-group">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@company.com"
                                disabled={subscribeStatus === 'loading'}
                                aria-label="Email address for newsletter"
                            />
                            <button
                                type="submit"
                                disabled={subscribeStatus === 'loading'}
                                aria-label="Subscribe"
                            >
                                {subscribeStatus === 'loading' ? (
                                    <Loader2 size={18} className="spinner" aria-hidden="true" />
                                ) : (
                                    <>
                                        <span>Subscribe</span>
                                        <Send size={16} aria-hidden="true" />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    {subscribeStatus === 'success' && (
                        <div className="newsletter-message success" role="alert">
                            <Check size={16} aria-hidden="true" /> Subscription successful!
                        </div>
                    )}
                    {subscribeStatus === 'error' && (
                        <div className="newsletter-message error" role="alert">
                            <AlertCircle size={16} aria-hidden="true" /> {errorMessage}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
