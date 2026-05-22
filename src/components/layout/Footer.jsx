import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Mail, ArrowRight, CheckCircle } from 'lucide-react';
import Button from '../common/Button';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 3000);
  };

  return (
    <footer className="bg-black border-t border-border-dark pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Information */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <Dumbbell className="w-8 h-8 text-primary" />
            <span className="font-display font-black text-2xl uppercase tracking-widest text-white">
              GYM <span className="text-primary italic">V1</span>
            </span>
          </Link>
          <p className="text-sm text-text-muted leading-relaxed font-sans">
            Redefining training limits. Gym V1 is a high-performance ecosystem designed for physical evolution, luxury training aesthetics, and state-of-the-art conditioning.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-9 h-9 rounded-full bg-bg-card border border-border-dark flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all duration-300">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-bg-card border border-border-dark flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all duration-300">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-bg-card border border-border-dark flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all duration-300">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-bg-card border border-border-dark flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all duration-300">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><polyline points="10 15 15 12 10 9"/></svg>
            </a>
          </div>
        </div>

        {/* Navigation Quick Links */}
        <div>
          <h4 className="font-display font-extrabold text-sm uppercase tracking-widest text-white mb-6 border-l-2 border-primary pl-3">
            Elite Links
          </h4>
          <ul className="space-y-4 font-sans text-sm">
            <li>
              <Link to="/" className="text-text-muted hover:text-white transition-colors duration-200 uppercase tracking-wider font-semibold text-xs">Home</Link>
            </li>
            <li>
              <Link to="/classes" className="text-text-muted hover:text-white transition-colors duration-200 uppercase tracking-wider font-semibold text-xs">Classes</Link>
            </li>
            <li>
              <Link to="/memberships" className="text-text-muted hover:text-white transition-colors duration-200 uppercase tracking-wider font-semibold text-xs">Memberships</Link>
            </li>
            <li>
              <Link to="/contact" className="text-text-muted hover:text-white transition-colors duration-200 uppercase tracking-wider font-semibold text-xs">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Club Details */}
        <div>
          <h4 className="font-display font-extrabold text-sm uppercase tracking-widest text-white mb-6 border-l-2 border-primary pl-3">
            The Sanctuary
          </h4>
          <ul className="space-y-4 text-sm text-text-muted font-sans">
            <li className="leading-relaxed">
              <span className="text-white block font-semibold text-xs uppercase tracking-wider mb-1">Headquarters</span>
              100 Cinematic Parkway, Suite 500<br />
              Los Angeles, CA 90028
            </li>
            <li>
              <span className="text-white block font-semibold text-xs uppercase tracking-wider mb-1">Hours</span>
              Mon - Fri: 5:00 AM - 11:00 PM<br />
              Sat - Sun: 7:00 AM - 9:00 PM
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h4 className="font-display font-extrabold text-sm uppercase tracking-widest text-white mb-6 border-l-2 border-primary pl-3">
            Inner Circle
          </h4>
          <p className="text-xs text-text-muted mb-4 font-sans leading-relaxed">
            Subscribe to receive members-only launch events, high-performance coaching tips, and priority slots.
          </p>
          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="relative flex items-center">
              <input
                type="email"
                required
                placeholder="EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-bg-card border border-border-dark px-4 py-3 pr-12 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 text-text-muted hover:text-primary transition-colors cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2 text-primary font-display font-bold text-xs uppercase tracking-widest bg-primary/10 border border-primary/20 p-3">
              <CheckCircle className="w-4 h-4" />
              Subscribed to V1 newsletter
            </div>
          )}
        </div>
      </div>

      {/* Sub Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-border-dark flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-text-muted">
        <p className="font-sans">
          &copy; {new Date().getFullYear()} GYM V1 Inc. All rights reserved. Made for elite performance.
        </p>
        <div className="flex gap-6 font-sans">
          <a href="#" className="hover:text-white transition-colors duration-200">PRIVACY POLICY</a>
          <a href="#" className="hover:text-white transition-colors duration-200">TERMS OF SERVICE</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
