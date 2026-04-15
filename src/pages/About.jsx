import React from 'react';

const About = () => {
  return (
    <section>
      <div className="container text-center">
        <h1>Our Mission</h1>
        <p style={{ marginTop: '30px', color: 'var(--color-text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '30px auto' }}>
          At EcoAura, we are transforming sanitation across Sierra Leone. We engineer durable, high-capacity bio-digesters designed specifically for local soil and weather conditions, eradicating the need for hazardous and expensive septic tanks.
        </p>
        
        <div className="glass-panel" style={{ marginTop: '50px', padding: '50px', display: 'inline-block', maxWidth: '800px', textAlign: 'left' }}>
          <h2>Why We Choose Bio-Filtration over Biogas</h2>
          <p style={{ marginTop: '20px', color: 'var(--color-text-muted)' }}>
            We focus exclusively on clean waste management rather than biogas production. Here's why: 
            Our priority is reliable community health, affordability, and zero maintenance. Biogas requires intense monitoring, perfectly balanced inputs, and constant upkeep which often leads to system failure.
            <br/><br/>
            Our bio-digesters are set-and-forget: they silently naturally process waste, leaving you with zero odors and zero emptying costs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
