import React from 'react';
import { MessageCircle, MapPin, Phone, Mail } from 'lucide-react';
import { handleWhatsAppClick } from '../utils/whatsapp';

const Contact = () => {
  return (
    <section>
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '10px' }}>Get in Touch</h1>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '60px', fontSize: '1.2rem' }}>
          Have questions or want to schedule an inspection? Reach out to us today.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '60px' }}>
          <div className="glass-panel" style={{ padding: '50px' }}>
            <h2 style={{ marginBottom: '30px' }}>Contact Information</h2>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
              <div style={{ color: 'var(--color-accent-green)' }}><Phone size={32} /></div>
              <div>
                <h4 style={{ margin: 0 }}>Phone / WhatsApp</h4>
                <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>+232 75 080078</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
              <div style={{ color: 'var(--color-accent-aqua)' }}><Mail size={32} /></div>
              <div>
                <h4 style={{ margin: 0 }}>Email</h4>
                <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>hello@ecoaura-sl.com</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ color: 'var(--color-text-muted)' }}><MapPin size={32} /></div>
              <div>
                <h4 style={{ margin: 0 }}>Office</h4>
                <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>Freetown, Sierra Leone</p>
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '50px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '20px' }}>The Fastest Way to Reach Us</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '40px', lineHeight: '1.6' }}>
              Skip the forms and get an immediate response. Click the button below to message us directly on WhatsApp so we can arrange your free property inspection.
            </p>
            <button className="btn-primary" style={{ padding: '20px 40px', fontSize: '1.2rem', width: '100%' }} onClick={handleWhatsAppClick}>
              <MessageCircle size={28} /> Message on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
