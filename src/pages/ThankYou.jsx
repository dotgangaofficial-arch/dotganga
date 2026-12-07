import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../App.css';
import './ThankYou.css';

// Brand Assets
import logo from '../assets/images/dotgangalogo.webp';
import dotSocial from '../assets/images/dotsocial.webp';
import digitalPren from '../assets/images/digitalpren.webp';
import whatsappIcon from '../assets/whatsapp-svgrepo-com.svg';

export default function ThankYou() {
  const location = useLocation();
  const submissionMeta = location.state || null;
  const rawPhone = '919772212226';

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Thank You | DotGanga';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const whatsappText = submissionMeta?.businessName
    ? `Hi DotGanga, I just submitted an inquiry for ${submissionMeta.businessName} and would love to connect.`
    : 'Hi DotGanga, I just submitted the project inquiry form on your website.';

  return (
    <div className="thankyou-page-wrapper">
      {/* Navigation Header */}
      <header className="navbar">
        <div className="logo-container">
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center' }}>
            <img src={logo} alt="DotGanga Logo" className="logo-img" />
          </Link>
        </div>
        <Link
          to="/contact"
          className="btn-contact"
          style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
        >
          Contact us
        </Link>
      </header>

      {/* Main Content */}
      <main className="thankyou-main-container">
        <section className="thankyou-elevated-card">
          <div className="thankyou-success-circle" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="thankyou-success-svg" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <div className="thankyou-tag-badge">
            <span className="thankyou-badge-dot"></span>
            INQUIRY RECEIVED
          </div>

          <h1 className="thankyou-title">
            Thank You{submissionMeta?.contactPerson ? `, ${submissionMeta.contactPerson}` : ''}!{' '}
            <span className="text-red-accent">We’ve Got Your Brief.</span>
          </h1>

          <p className="thankyou-subtitle">
            Your project details have been submitted successfully. Our strategy team will review your brand goals and reach out within <strong>24 hours</strong>.
          </p>

          {(submissionMeta?.businessName || submissionMeta?.servicesNeeded || submissionMeta?.budgetStage) && (
            <div className="thankyou-summary-box">
              {submissionMeta.businessName && (
                <div className="thankyou-summary-item">
                  <span className="summary-label">Brand</span>
                  <span className="summary-value">{submissionMeta.businessName}</span>
                </div>
              )}
              {submissionMeta.servicesNeeded && (
                <div className="thankyou-summary-item">
                  <span className="summary-label">Focus Areas</span>
                  <span className="summary-value">{submissionMeta.servicesNeeded}</span>
                </div>
              )}
              {submissionMeta.budgetStage && (
                <div className="thankyou-summary-item">
                  <span className="summary-label">Budget / Stage</span>
                  <span className="summary-value">{submissionMeta.budgetStage}</span>
                </div>
              )}
            </div>
          )}

          <div className="thankyou-next-steps">
            <div className="next-step-card">
              <span className="next-step-num">01</span>
              <h3>Brand &amp; Audit Review</h3>
              <p>We review your website, Instagram presence, and current growth bottlenecks.</p>
            </div>
            <div className="next-step-card">
              <span className="next-step-num">02</span>
              <h3>WhatsApp / Call Scheduling</h3>
              <p>Our team connects with you to lock in a quick discovery call slot.</p>
            </div>
            <div className="next-step-card">
              <span className="next-step-num">03</span>
              <h3>Actionable Roadmap</h3>
              <p>We walk through tailored creative, ad, and growth recommendations for your brand.</p>
            </div>
          </div>

          <div className="thankyou-actions">
            <Link to="/" className="btn-thankyou-home">
              ← Back to Home
            </Link>
            <a
              href={`https://wa.me/${rawPhone}?text=${encodeURIComponent(whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-thankyou-whatsapp"
            >
              <img src={whatsappIcon} alt="" className="thankyou-whatsapp-icon" />
              Fast-Track on WhatsApp
            </a>
          </div>
        </section>
      </main>

      {/* Brand Footer */}
      <footer className="brand-footer">
        <div className="footer-top">
          <div className="footer-brand-info">
            <img src={logo} alt="DotGanga Logo" className="footer-logo" />
            <p className="footer-tagline">
              Pushing brands beyond boundaries through design, storytelling, and strategy.
            </p>
          </div>

          <div className="footer-partners">
            <img src={dotSocial} alt="DotSocial" className="footer-partner-logo dotsocial-logo" />
            <a href="https://www.instagram.com/digitallpreneurs/" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex' }}>
              <img src={digitalPren} alt="DigitalPren" className="footer-partner-logo digitalpren-logo" />
            </a>
            <div className="footer-social-links">
              <a href="https://www.instagram.com/dotganga/" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="https://in.linkedin.com/company/dotganga" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-links-column">
              <span className="footer-column-title">Company</span>
              <Link to="/careers" className="footer-link">Careers</Link>
              <Link to="/privacy-policy" className="footer-link">Privacy Policy</Link>
              <Link to="/terms" className="footer-link">Terms &amp; Conditions</Link>
              <div className="footer-contact-row">
                <Link to="/contact" className="footer-link">Contact Us</Link>
                <div className="footer-social-links mobile-social-links">
                  <a href="https://www.instagram.com/dotganga/" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="Instagram">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>
                  <a href="https://in.linkedin.com/company/dotganga" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="LinkedIn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright-text">
            © {new Date().getFullYear()} DotGanga. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
