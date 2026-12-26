import React, { useState } from 'react';

export default function Footer() {
  const [activeModal, setActiveModal] = useState(null);

  const closeModal = () => setActiveModal(null);

  return (
    <>
      <footer style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--body-color)', padding: '4rem 2rem 2rem 2rem', borderTop: '1px solid var(--border-color)', marginTop: '4rem' }}>
      
      {/* Huge Background Text */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '20vw', fontWeight: '900', color: 'rgba(255,255,255,0.02)', whiteSpace: 'nowrap', zIndex: 0, fontFamily: 'var(--second-font)', letterSpacing: '5px', pointerEvents: 'none' }}>
        OSHADHA
      </div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3rem', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Social Icons Row */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { icon: 'ri-github-fill', link: 'https://github.com/Oshadha-Nimantha' },
            { icon: 'ri-linkedin-fill', link: 'https://linkedin.com/in/oshadhanim' },
            { icon: 'ri-graduation-cap-line', link: '#' },
            { icon: 'ri-mail-line', link: 'mailto:nimanthaklwo.22@uom.lk' }
          ].map((item, idx) => (
            <a key={idx} href={item.link} target="_blank" rel="noreferrer" style={{ width: '50px', height: '50px', borderRadius: '50%', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-color)', transition: 'all 0.3s', textDecoration: 'none' }} 
               onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--first-color)'; e.currentTarget.style.color = 'var(--first-color)'; }}
               onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.color = 'var(--text-color)'; }}>
              <i className={item.icon} style={{ fontSize: '1.2rem' }}></i>
            </a>
          ))}
        </div>

        {/* Links Row */}
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center', fontSize: 'var(--smaller-font-size)', color: 'var(--text-color)', textTransform: 'uppercase', letterSpacing: '1px' }}>
          <span style={{ cursor: 'pointer', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--first-color)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-color)'} onClick={() => setActiveModal('privacy')}>Privacy Policy</span>
          <span style={{ cursor: 'pointer', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--first-color)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-color)'} onClick={() => setActiveModal('terms')}>Terms of Service</span>
          <span>© {new Date().getFullYear()} Oshadha Nimantha. All rights reserved.</span>
        </div>

        {/* Bottom Elements */}
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '1rem', flexWrap: 'wrap', gap: '2rem' }}>
          <a href="https://github.com/Oshadha-Nimantha" target="_blank" rel="noreferrer" style={{ fontFamily: 'var(--second-font)', fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--white-color)', display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'uppercase' }}
             onMouseEnter={(e) => e.currentTarget.style.color = 'var(--first-color)'} 
             onMouseLeave={(e) => e.currentTarget.style.color = 'var(--white-color)'}>
            VIEW ON GITHUB <i className="ri-arrow-right-up-line" style={{ fontSize: '1.8rem' }}></i>
          </a>
          
          {/* Monogram */}
          <div style={{ fontFamily: 'var(--second-font)', fontSize: '8rem', fontWeight: '900', color: 'var(--white-color)', lineHeight: '0.8', display: 'flex', alignItems: 'flex-end' }}>
            ON<div style={{ width: '40px', height: '40px', backgroundColor: 'var(--first-color)', marginLeft: '8px' }}></div>
          </div>
        </div>

      </div>
    </footer>

      {/* Modals */}
      {activeModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)' }} onClick={closeModal}>
          <div className="glass-card" style={{ maxWidth: '600px', width: '100%', padding: '2.5rem', position: 'relative', maxHeight: '80vh', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
            <i className="ri-close-line" style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '2rem', cursor: 'pointer', color: 'var(--text-color)', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--first-color)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-color)'} onClick={closeModal}></i>
            <h2 style={{ fontSize: 'var(--h2-font-size)', color: 'var(--first-color)', marginBottom: '1.5rem' }}>
              {activeModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            </h2>
            <div style={{ color: 'var(--text-color)', fontSize: '0.9rem', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {activeModal === 'privacy' ? (
                <>
                  <p>Last updated: {new Date().toLocaleDateString()}</p>
                  <p>Thank you for visiting my portfolio. Your privacy is important to me. This Privacy Policy explains how I collect, use, and protect any information you may provide while using this website.</p>
                  <h3 style={{ color: 'var(--white-color)', fontSize: '1.1rem', marginTop: '0.5rem' }}>Information Collection</h3>
                  <p>When you use the contact form, I collect the information you provide, such as your name, email address, and message, solely for the purpose of responding to your inquiry.</p>
                  <h3 style={{ color: 'var(--white-color)', fontSize: '1.1rem', marginTop: '0.5rem' }}>Use of Information</h3>
                  <p>The information collected is used exclusively for communication regarding your message. It is not shared, sold, or rented to any third parties.</p>
                  <h3 style={{ color: 'var(--white-color)', fontSize: '1.1rem', marginTop: '0.5rem' }}>Data Security</h3>
                  <p>I take reasonable measures to protect the information you submit against unauthorized access or disclosure.</p>
                </>
              ) : (
                <>
                  <p>Last updated: {new Date().toLocaleDateString()}</p>
                  <p>By accessing and using this portfolio website, you accept and agree to be bound by the terms and provision of this agreement.</p>
                  <h3 style={{ color: 'var(--white-color)', fontSize: '1.1rem', marginTop: '0.5rem' }}>Intellectual Property</h3>
                  <p>The content, layout, design, data, databases and graphics on this website are protected by intellectual property laws and are owned by Oshadha Nimantha, unless otherwise stated. You may not reproduce, download, transmit or retransmit any part of this website without prior written consent.</p>
                  <h3 style={{ color: 'var(--white-color)', fontSize: '1.1rem', marginTop: '0.5rem' }}>Disclaimer</h3>
                  <p>The information provided on this website is for general informational purposes only. While I strive to keep the information up to date and correct, I make no representations or warranties of any kind about the completeness or accuracy with respect to the website.</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
