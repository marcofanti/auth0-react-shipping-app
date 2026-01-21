import { useAuth0 } from '@auth0/auth0-react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import Shipping from './Shipping';

function HomePage() {
  const { isAuthenticated, isLoading, error, loginWithRedirect } = useAuth0();

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-card">
          <h2>Oops!</h2>
          <p>{error.message}</p>
          <button onClick={() => window.location.reload()} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Show dashboard when authenticated
  if (isAuthenticated) {
    return <Dashboard />;
  }

  // Landing page for unauthenticated users
  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="landing-nav">
        <div className="nav-container">
          <div className="logo">
            <div className="logo-shield">SS</div>
            <span className="logo-text">SwiftShip Express</span>
          </div>
          <div className="nav-links">
            <a href="#track">Track</a>
            <a href="#ship">Ship</a>
            <a href="#locations">Locations</a>
            <a href="#support">Support</a>
          </div>
          <div className="nav-actions">
            <button onClick={() => loginWithRedirect({ authorizationParams: { screen_hint: 'signup' } })} className="btn-primary btn-lg">
              Get Started
            </button>
            <button onClick={() => loginWithRedirect()} className="btn-primary btn-lg">
              Sign in
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">Ship. Track. Deliver.</h1>
            <p className="hero-description">
              Reliable shipping solutions for your business and personal needs
            </p>

            <div className="quick-track">
              <input
                type="text"
                placeholder="Enter tracking number"
                className="track-input"
              />
              <button className="track-btn">Track</button>
            </div>

            <div className="login-prompt">
              <p>Sign in to access your shipping dashboard and manage all your shipments</p>
              <button onClick={() => loginWithRedirect()} className="btn-primary btn-lg">
                Sign In to Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Everything you need for shipping</h2>
            <p>Powerful features designed to make shipping simple and reliable</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3>Global Reach</h3>
              <p>Ship to over 220 countries and territories worldwide</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast Delivery</h3>
              <p>Express options available for urgent shipments</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Handling</h3>
              <p>Your packages are protected every step of the way</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Real-time Tracking</h3>
              <p>Monitor your shipment from pickup to delivery</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📦</div>
              <h3>Easy Packaging</h3>
              <p>Get packaging supplies and shipping labels delivered to your door</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Competitive Rates</h3>
              <p>Best pricing for both domestic and international shipping</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reliability Section */}
      <section id="reliability" className="security-section">
        <div className="section-container">
          <div className="security-content">
            <div className="security-text">
              <h2>Reliable shipping you can trust</h2>
              <p>We handle millions of packages every day with care and precision. Your shipments are in good hands.</p>
              <div className="security-list">
                {[
                  '99.9% on-time delivery rate',
                  'Package insurance up to $100,000',
                  'Real-time GPS tracking',
                  '24/7 customer support',
                  'Signature confirmation available',
                ].map((item, i) => (
                  <div key={i} className="security-item">
                    <div className="check-icon">
                      <svg fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="security-visual">
              <div className="shield-glow"></div>
              <div className="shield-outer">
                <div className="shield-middle">
                  <div className="shield-inner">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="section-container">
          <h2>Ready to start shipping?</h2>
          <p>Join thousands of businesses who trust SwiftShip Express for their shipping needs. Create your account and ship your first package today.</p>
          <button onClick={() => loginWithRedirect({ authorizationParams: { screen_hint: 'signup' } })} className="btn-primary btn-lg">
            Get Started — It's Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">
                <div className="logo-shield">SS</div>
                <span className="logo-text">SwiftShip Express</span>
              </div>
              <p>Reliable shipping for the digital age.</p>
            </div>
            <div className="footer-links">
              <h4>Services</h4>
              <ul>
                <li><a href="#track">Track Package</a></li>
                <li><a href="#rates">Get a Quote</a></li>
                <li><a href="#locations">Find Locations</a></li>
                <li><a href="#business">Business Solutions</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About SwiftShip</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#news">Newsroom</a></li>
                <li><a href="#contact">Contact Us</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Support</h4>
              <ul>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#shipping-guide">Shipping Guide</a></li>
                <li><a href="#claims">File a Claim</a></li>
                <li><a href="#faq">FAQs</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} SwiftShip Express. Demo site for Auth0 integration.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shipping" element={<Shipping />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
