import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  const features = [
    {
      icon: 'fas fa-eye',
      title: 'OCR Extraction',
      description: 'Advanced optical character recognition to extract certificate data with 99.9% accuracy.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'AI Tamper Detection',
      description: 'Machine learning algorithms detect forged certificates and suspicious modifications.'
    },
    {
      icon: 'fas fa-link',
      title: 'Blockchain Validation',
      description: 'Immutable blockchain records ensure certificate authenticity and prevent fraud.'
    },
    {
      icon: 'fas fa-bell',
      title: 'Real-Time Alerts',
      description: 'Instant notifications for verification results and security threats.'
    }
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>
        
        <div className="container">
          <div className="hero-content">
            <div className="hero-text animate-fadeInUp">
              <h1 className="hero-title">
                <span className="white-text">Authenticate Certificates</span>
                <br />
                Instantly
              </h1>
              <p className="hero-subtitle">
                Secure, Scalable, and AI-powered verification for students, institutions, and employers.
                Trust the future of academic credential verification.
              </p>
              <div className="hero-actions">
                <Link to="/verify" className="btn btn-primary btn-lg">
                  <i className="fas fa-search"></i>
                  Verify Certificate
                </Link>
                <Link to="/login" className="btn btn-secondary btn-lg">
                  <i className="fas fa-university"></i>
                  Institution Login
                </Link>
              </div>
            </div>
            
            <div className="hero-illustration animate-slideInRight">
              <div className="certificate-card">
                <div className="certificate-header">
                  <i className="fas fa-graduation-cap"></i>
                  <span>Certificate of Completion</span>
                </div>
                <div className="certificate-content">
                  <div className="certificate-field">
                    <label>Student Name:</label>
                    <span>John Doe</span>
                  </div>
                  <div className="certificate-field">
                    <label>Course:</label>
                    <span>Computer Science</span>
                  </div>
                  <div className="certificate-field">
                    <label>Grade:</label>
                    <span>A+</span>
                  </div>
                  <div className="verification-badge">
                    <i className="fas fa-check-circle"></i>
                    <span>Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-header animate-fadeInUp">
            <h2 className="features-title">Why Choose Our Platform?</h2>
            <p className="features-subtitle">
              Cutting-edge technology meets user-friendly design for the most reliable certificate verification.
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item animate-fadeInUp">
              <div className="stat-number">1M+</div>
              <div className="stat-label">Certificates Verified</div>
            </div>
            <div className="stat-item animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              <div className="stat-number">500+</div>
              <div className="stat-label">Institutions</div>
            </div>
            <div className="stat-item animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Accuracy Rate</div>
            </div>
            <div className="stat-item animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content card animate-fadeInUp">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-subtitle">
              Join thousands of institutions and employers who trust our platform for certificate verification.
            </p>
            <div className="cta-actions">
              <Link to="/signup" className="btn btn-primary btn-lg">
                <i className="fas fa-rocket"></i>
                Get Started Now
              </Link>
              <Link to="/verify" className="btn btn-secondary btn-lg">
                <i className="fas fa-play"></i>
                Try Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .landing-page {
          min-height: 100vh;
        }

        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--primary-gradient);
          z-index: -1;
        }

        .hero-shapes {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        .shape {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          animation: float 6s ease-in-out infinite;
        }

        .shape-1 {
          width: 200px;
          height: 200px;
          top: 10%;
          left: 10%;
          animation-delay: 0s;
        }

        .shape-2 {
          width: 150px;
          height: 150px;
          top: 60%;
          right: 15%;
          animation-delay: 2s;
        }

        .shape-3 {
          width: 100px;
          height: 100px;
          bottom: 20%;
          left: 20%;
          animation-delay: 4s;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-16);
          align-items: center;
          padding: var(--space-20) 0;
        }

        .gradient-text {
           background: linear-gradient(to right, #ffffff, #e5e5e5);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
      }

        .hero-title {
          font-size: var(--font-size-5xl);
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: var(--space-6);
          color: white;
        }

        .hero-subtitle {
          font-size: var(--font-size-xl);
          line-height: 1.6;
          margin-bottom: var(--space-8);
          color: rgba(255, 255, 255, 0.9);
        }

        .hero-actions {
          display: flex;
          gap: var(--space-4);
          flex-wrap: wrap;
        }

        .hero-illustration {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .certificate-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: var(--radius-2xl);
          padding: var(--space-8);
          box-shadow: var(--shadow-2xl);
          max-width: 400px;
          width: 100%;
          animation: pulse 3s ease-in-out infinite;
        }

        .certificate-header {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          margin-bottom: var(--space-6);
          padding-bottom: var(--space-4);
          border-bottom: 2px solid var(--primary-gradient);
        }

        .certificate-header i {
          font-size: var(--font-size-2xl);
          color: var(--primary-blue);
        }

        .certificate-header span {
          font-size: var(--font-size-lg);
          font-weight: 700;
          color: var(--text-primary);
        }

        .certificate-content {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .certificate-field {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-2) 0;
        }

        .certificate-field label {
          font-weight: 600;
          color: var(--text-secondary);
        }

        .certificate-field span {
          font-weight: 500;
          color: var(--text-primary);
        }

        .verification-badge {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          background: var(--success-green);
          color: white;
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-full);
          font-weight: 600;
          margin-top: var(--space-4);
          justify-content: center;
        }

        .features {
          padding: var(--space-20) 0;
          background: var(--bg-secondary);
        }

        .features-header {
          text-align: center;
          margin-bottom: var(--space-16);
        }

        .features-title {
          font-size: var(--font-size-4xl);
          font-weight: 800;
          margin-bottom: var(--space-4);
          color: var(--text-primary);
        }

        .features-subtitle {
          font-size: var(--font-size-xl);
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-8);
        }

        .feature-card {
          text-align: center;
          padding: var(--space-8);
        }

        .feature-icon {
          width: 80px;
          height: 80px;
          background: var(--primary-gradient);
          border-radius: var(--radius-2xl);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--space-6);
        }

        .feature-icon i {
          font-size: var(--font-size-2xl);
          color: white;
        }

        .feature-title {
          font-size: var(--font-size-xl);
          font-weight: 700;
          margin-bottom: var(--space-4);
          color: var(--text-primary);
        }

        .feature-description {
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .stats {
          padding: var(--space-20) 0;
          background: var(--primary-gradient);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--space-8);
        }

        .stat-item {
          text-align: center;
          color: white;
        }

        .stat-number {
          font-size: var(--font-size-5xl);
          font-weight: 900;
          margin-bottom: var(--space-2);
        }

        .stat-label {
          font-size: var(--font-size-lg);
          font-weight: 600;
          opacity: 0.9;
        }

        .cta {
          padding: var(--space-20) 0;
          background: var(--bg-secondary);
        }

        .cta-content {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
          padding: var(--space-12);
        }

        .cta-title {
          font-size: var(--font-size-4xl);
          font-weight: 800;
          margin-bottom: var(--space-4);
          color: var(--text-primary);
        }

        .cta-subtitle {
          font-size: var(--font-size-xl);
          color: var(--text-secondary);
          margin-bottom: var(--space-8);
        }

        .cta-actions {
          display: flex;
          gap: var(--space-4);
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .hero-content {
            grid-template-columns: 1fr;
            gap: var(--space-8);
            text-align: center;
          }

          .hero-title {
            font-size: var(--font-size-4xl);
          }

          .hero-subtitle {
            font-size: var(--font-size-lg);
          }

          .hero-actions {
            justify-content: center;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .cta-actions {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
