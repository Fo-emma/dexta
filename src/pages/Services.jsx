import React from 'react';
import { handleWhatsAppClick } from '../utils/whatsapp';
import { Home, Building2, Droplets, Wrench } from 'lucide-react';

const Services = () => {
  return (
    <section>
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Our Services</h1>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '60px', fontSize: '1.2rem' }}>
          Sustainable, completely odor-free waste management solutions for any property size.
        </p>
        
        <div style={{ display: 'grid', gap: '30px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          
          <div className="glass-panel" style={{ padding: '40px' }}>
            <div style={{ marginBottom: '20px', color: 'var(--color-accent-green)' }}>
              <Home size={40} />
            </div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Residential Bio-Digesters</h2>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
              Perfectly sized for single-family homes and compounds. Replaces old septic tanks entirely while utilizing 70% less space. Fits easily under driveways or small gardens.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '40px' }}>
            <div style={{ marginBottom: '20px', color: 'var(--color-accent-aqua)' }}>
              <Building2 size={40} />
            </div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Commercial Installation</h2>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
              High-capacity, robust systems designed for schools, hospitals, offices, and large apartment complexes handling hundreds of users daily.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '40px' }}>
            <div style={{ marginBottom: '20px', color: 'var(--color-accent-green)' }}>
              <Droplets size={40} />
            </div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Site Consultation</h2>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
              Before we build, we perform a thorough property assessment. We analyze your soil type, water table, and household size to ensure the perfect fit.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '40px' }}>
            <div style={{ marginBottom: '20px', color: 'var(--color-text-main)' }}>
              <Wrench size={40} />
            </div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Upgrades & Conversions</h2>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
              Do you have a leaking or endlessly filling septic tank? We can seal it and convert the existing structure into a rapidly filtering bio-digester.
            </p>
          </div>

        </div>

        <div style={{ marginTop: '80px', textAlign: 'center' }}>
          <button className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.2rem' }} onClick={handleWhatsAppClick}>
            Book a Site Inspection
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
