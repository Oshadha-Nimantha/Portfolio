import React, { useState } from 'react';
import TiltCard from './TiltCard';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  const categories = [
    {
      id: 0,
      title: 'Hardware Engineering',
      icon: 'ri-cpu-line',
      tools: [
        { name: 'Altium', img: `${import.meta.env.BASE_URL}altium.svg` },
        { name: 'KiCad', img: 'https://cdn.simpleicons.org/kicad/white' },
        { name: 'SolidWorks', img: 'https://cdn.simpleicons.org/dassaultsystemes/white' },
        { name: 'LTspice', icon: 'ri-pulse-line' },
        { name: 'Multisim', icon: 'ri-dashboard-3-line' }
      ]
    },
    {
      id: 1,
      title: 'Programming',
      icon: 'ri-code-box-line',
      tools: [
        { name: 'C++', img: 'https://cdn.simpleicons.org/cplusplus/white' },
        { name: 'C', img: 'https://cdn.simpleicons.org/c/white' },
        { name: 'Python', img: 'https://cdn.simpleicons.org/python/white' }
      ]
    },
    {
      id: 2,
      title: 'Networking',
      icon: 'ri-global-line',
      tools: [
        { name: 'Wireshark', img: 'https://cdn.simpleicons.org/wireshark/white' },
        { name: 'Cisco PT', img: 'https://cdn.simpleicons.org/cisco/white' },
        { name: 'Kali Linux', img: 'https://cdn.simpleicons.org/kalilinux/white' }
      ]
    },
    {
      id: 3,
      title: 'Creative Design',
      icon: 'ri-palette-line',
      tools: [
        { name: 'Photoshop', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/photoshop/photoshop-original.svg' },
        { name: 'Canva', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg' },
        { name: 'Premiere', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/premierepro/premierepro-original.svg' }
      ]
    }
  ];

  return (
    <section id="skills" className="section container">
      <h2 className="section__title">
        Engineering <span>Toolkit</span>
      </h2>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', marginTop: '2rem' }}>
        {/* Left Side: Categories */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column' }}>
          {categories.map((cat) => (
            <div 
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                padding: '1.5rem 0',
                borderBottom: '1px solid var(--border-color)',
                cursor: 'pointer',
                color: activeCategory === cat.id ? 'var(--first-color)' : 'var(--text-color)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--first-color)'}
              onMouseLeave={(e) => {
                if (activeCategory !== cat.id) e.currentTarget.style.color = 'var(--text-color)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <i className={cat.icon} style={{ fontSize: '1.8rem' }}></i>
                <span style={{ fontSize: 'var(--h3-font-size)', fontWeight: '500', color: activeCategory === cat.id ? 'var(--white-color)' : 'inherit' }}>{cat.title}</span>
              </div>
              <i className={activeCategory === cat.id ? 'ri-subtract-line' : 'ri-add-line'} style={{ color: activeCategory === cat.id ? 'var(--first-color)' : 'inherit' }}></i>
            </div>
          ))}
        </div>

        {/* Right Side: Tools Grid */}
        <div style={{ flex: '1 1 350px' }}>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-color)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '2.5rem', fontWeight: 'bold' }}>
            {categories.find(c => c.id === activeCategory).title} Tools
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: '2rem' }}>
            {categories.find(c => c.id === activeCategory).tools.map((tool, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2rem' }}>
                <TiltCard maxTilt={14} scale={1.08} style={{
                  width: '85px',
                  height: '85px',
                  backgroundColor: 'var(--glass-color)',
                  backdropFilter: 'blur(14px)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  color: 'var(--white-color)',
                  transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s, color 0.3s, box-shadow 0.3s',
                  cursor: 'default'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--first-color)';
                  e.currentTarget.style.color = 'var(--first-color)';
                  e.currentTarget.style.boxShadow = '0 15px 30px rgba(0,0,0,0.3), 0 0 20px hsla(var(--hue), 75%, 60%, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.color = 'var(--white-color)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                >
                  {tool.img ? (
                    <img src={tool.img} alt={tool.name} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
                  ) : (
                    <i className={tool.icon}></i>
                  )}
                </TiltCard>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-color)', textTransform: 'uppercase', letterSpacing: '1px', textAlign: 'center' }}>
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
