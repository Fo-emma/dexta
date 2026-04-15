import React from 'react';
import { ArrowRight, CheckCircle2, XOctagon, MessageCircle, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { handleWhatsAppClick } from '../utils/whatsapp';

const Home = () => {
  return (
    <>
      <section className="hero" style={{ paddingTop: '50px' }}>
        <div className="container hero-content">
          <div className="hero-text">
            <h1>
              The Future of <br/>
              <span className="text-gradient">Sanitation.</span>
            </h1>
            <p>
              Upgrade to a durable, affordable, and eco-friendly bio-digester in Sierra Leone. Say goodbye to expensive, overflowing septic tanks forever.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={handleWhatsAppClick}>
                Get a Free Quote <ArrowRight size={20} />
              </button>
              <Link to="/services" className="btn-secondary">
                How it Works
              </Link>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="glow-orb animate-pulse"></div>
            <div className="glass-panel hero-card animate-float-slow">
              <div className="hero-card-icon">
                <Leaf size={40} />
              </div>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>Zero Odor. Zero Emptying.</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>
                Advanced natural bio-filtration that handles household waste quietly and efficiently. 
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="vs-section">
        <div className="container">
          <div className="vs-header">
            <h2>Why Stay in the Past?</h2>
            <p>The traditional septic tank is holding your property back.</p>
          </div>

          <div className="vs-grid">
            <div className="card-septic">
              <div className="card-title">
                <XOctagon className="list-icon bad" size={40} />
                Traditional Septic
              </div>
              <div className="list-items">
                <div className="list-item">
                  <XOctagon size={24} className="list-icon bad" />
                  <div>
                    <h4>Expensive Maintenance</h4>
                    <p>Requires frequent vacuum trucks to empty.</p>
                  </div>
                </div>
                <div className="list-item">
                  <XOctagon size={24} className="list-icon bad" />
                  <div>
                    <h4>Foul Odors</h4>
                    <p>Often smells bad, especially during rainy season.</p>
                  </div>
                </div>
                <div className="list-item">
                  <XOctagon size={24} className="list-icon bad" />
                  <div>
                    <h4>Massive Space</h4>
                    <p>Takes up valuable compound space and risks cracking.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel card-ecoaura animate-float">
              <div className="card-title">
                <CheckCircle2 className="list-icon good" size={40} />
                EcoAura Bio-Digester
              </div>
              <div className="list-items">
                <div className="list-item">
                  <CheckCircle2 size={24} className="list-icon good" />
                  <div>
                    <h4>One-Time Investment</h4>
                    <p>Never needs emptying. Nature handles the decomposition.</p>
                  </div>
                </div>
                <div className="list-item">
                  <CheckCircle2 size={24} className="list-icon good" />
                  <div>
                    <h4>100% Odor Free</h4>
                    <p>Completely sealed bio-filtration keeps your home fresh.</p>
                  </div>
                </div>
                <div className="list-item">
                  <CheckCircle2 size={24} className="list-icon good" />
                  <div>
                    <h4>Compact & Durable</h4>
                    <p>Uses 70% less space. Engineered to last decades.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-box glass-panel">
            <h2>Ready to Upgrade Your Home?</h2>
            <p>Join the sanitation revolution today. Let us assess your property and provide a precise, affordable quote.</p>
            <button className="btn-primary" style={{ padding: '20px 40px', fontSize: '1.2rem' }} onClick={handleWhatsAppClick}>
              <MessageCircle size={24} /> Chat with Us on WhatsApp
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
