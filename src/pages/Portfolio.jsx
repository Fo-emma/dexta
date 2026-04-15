import React from 'react';
import { Camera } from 'lucide-react';

const Portfolio = () => {
  // Placeholder data for projects. You can easily swap 'imageUrl' with your actual photos later!
  const projects = [
    {
      id: 1,
      title: "5-Bedroom Compound",
      location: "Lumley, Freetown",
      description: "Replaced a failing septic tank with a compact, highly efficient bio-digester.",
      imageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Local School Installation",
      location: "Goderich",
      description: "High capacity commercial system built rapidly in 5 days to handle high traffic.",
      imageUrl: "https://images.unsplash.com/photo-1541888081628-ea118c7c729c?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Private Villa Construction",
      location: "Juba Hill",
      description: "Clean installation beneath the driveway. No yard space was sacrificed.",
      imageUrl: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Commercial Apartment",
      location: "Aberdeen",
      description: "Scaling our system for multi-family units, assuring absolutely zero odor emission.",
      imageUrl: "https://images.unsplash.com/photo-1509391366360-1e97fb57d45f?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <section>
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '15px' }}>Our Past Work</h1>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '50px', fontSize: '1.2rem', maxWidth: '750px', margin: '0 auto 50px auto' }}>
          Explore some of the durable and completely odor-free bio-digester installations we have meticulously constructed across Sierra Leone.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
          {projects.map(project => (
            <div key={project.id} className="glass-panel hover-lift" style={{ overflow: 'hidden', padding: 0 }}>
              <div style={{ height: '220px', width: '100%', background: '#0f172a', position: 'relative' }}>
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
                />
                <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(0,0,0,0.6)', padding: '6px', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Camera size={18} />
                </div>
              </div>
              <div style={{ padding: '30px' }}>
                <div style={{ color: 'var(--color-accent-green)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                  {project.location}
                </div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>{project.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.5' }}>
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
