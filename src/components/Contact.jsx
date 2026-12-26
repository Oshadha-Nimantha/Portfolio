import React from 'react';

export default function Contact() {
  const contactLinks = [
    {
      icon: 'ri-mail-line',
      label: 'BEST FOR PROJECT INQUIRIES',
      value: 'nimanthaklwo.22@uom.lk',
      link: 'mailto:nimanthaklwo.22@uom.lk',
      type: 'EMAIL'
    },
    {
      icon: 'ri-linkedin-fill',
      label: 'PROFESSIONAL NETWORK',
      value: 'in/oshadhanim',
      link: 'https://linkedin.com/in/oshadhanim',
      type: 'LINKEDIN'
    },
    {
      icon: 'ri-github-fill',
      label: 'OPEN SOURCE & PROJECTS',
      value: 'Oshadha-Nimantha',
      link: 'https://github.com/Oshadha-Nimantha',
      type: 'GITHUB'
    }
  ];

  return (
    <section id="contact" className="section container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', marginTop: '2rem' }}>
        
        {/* Left Side */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <h2 style={{ fontSize: '3.5rem', lineHeight: '1.1', margin: '0', fontFamily: 'var(--second-font)', fontWeight: '600' }}>
            Have a project in mind? <br />
            <span style={{ color: 'var(--first-color)' }}>Let's build</span> something <br />
            great together.
          </h2>
          
          <p style={{ color: 'var(--text-color)', maxWidth: '400px', lineHeight: '1.6', fontSize: 'var(--normal-font-size)' }}>
            Whether you're launching a product, scaling a platform, conducting research, or just want to connect — I'd love to hear from you.
          </p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '2rem', fontSize: '0.8rem', color: 'var(--text-color)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--first-color)', boxShadow: '0 0 10px var(--first-color)' }}></div>
            AVAILABLE FOR WORK
          </div>
        </div>

        {/* Right Side */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {contactLinks.map((item, index) => (
            <a 
              key={index} 
              href={item.link} 
              target="_blank" 
              rel="noreferrer"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                padding: '2rem 0', 
                borderBottom: '1px solid var(--border-color)', 
                color: 'var(--white-color)', 
                textDecoration: 'none',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--first-color)';
                const icon = e.currentTarget.querySelector('.contact-icon');
                if (icon) {
                  icon.style.borderColor = 'var(--first-color)';
                  icon.style.color = 'var(--first-color)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                const icon = e.currentTarget.querySelector('.contact-icon');
                if (icon) {
                  icon.style.borderColor = 'var(--border-color)';
                  icon.style.color = 'var(--text-color)';
                }
              }}
            >
              
              <div className="contact-icon" style={{ width: '50px', height: '50px', borderRadius: '50%', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-color)', marginRight: '1.5rem', transition: 'all 0.3s' }}>
                <i className={item.icon} style={{ fontSize: '1.2rem' }}></i>
              </div>
              
              <div style={{ flexGrow: 1 }}>
                <p style={{ fontSize: '0.65rem', color: 'var(--text-color)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.3rem' }}>{item.label}</p>
                <p style={{ fontSize: 'var(--h3-font-size)', margin: '0' }}>{item.value}</p>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.7rem', color: 'var(--text-color)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {item.type} <i className="ri-arrow-right-up-line" style={{ fontSize: '1rem' }}></i>
              </div>
            </a>
          ))}
        </div>
        
      </div>
    </section>
  );
}
