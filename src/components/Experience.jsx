import React from 'react';

export default function Experience() {
  const experiences = [
    {
      role: "Intern - Electronics Engineering",
      company: "Excel Tech Consulting (Pvt) Ltd",
      duration: "Nov 2025 – May 2026",
      description: "Involved in hardware development including PCB assembly, soldering, and circuit debugging. Assisted in firmware development and debugging for embedded systems and sensor interfacing."
    },
    {
      role: "Graphic Coordinator",
      company: "Electronic Club UoM",
      duration: "Sep 2025 – Present",
      description: "Managed timelines and delivered quality outputs under tight deadlines. Mentored junior designers."
    },
    {
      role: "Graphic Designer",
      company: "Electronic Club UoM",
      duration: "Sep 2024 – Aug 2025",
      description: "Designed promotional materials utilizing tools like Canva and Adobe Photoshop."
    }
  ];

  return (
    <section id="experience" className="section container">
      <h2 className="section__title section__title--left">
        My <span>Experience</span>
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--border-color)' }}>
        {experiences.map((exp, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.25rem 3rem',
              paddingBlock: '2rem',
              borderBottom: '1px solid var(--border-color)',
              alignItems: 'baseline',
              transition: 'border-color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderBottomColor = 'var(--first-color)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderBottomColor = 'var(--border-color)';
            }}
          >
            <div style={{ flex: '1 1 220px', maxWidth: '280px' }}>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-color)', letterSpacing: '0.04em', textTransform: 'uppercase', margin: '0 0 0.4rem 0' }}>
                {exp.duration}
              </p>
              <p style={{ color: 'var(--first-color)', margin: 0, fontWeight: '500', fontSize: '0.95rem' }}>
                {exp.company}
              </p>
            </div>

            <div style={{ flex: '2 1 320px' }}>
              <h3 style={{ fontSize: 'var(--h2-font-size)', margin: '0 0 0.6rem 0', color: 'var(--white-color)', fontWeight: '600' }}>
                {exp.role}
              </h3>
              <p style={{ margin: 0, color: 'var(--text-color)', lineHeight: '1.65', maxWidth: '640px' }}>
                {exp.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
