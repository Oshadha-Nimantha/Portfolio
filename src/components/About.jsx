import React from 'react';

export default function About() {
  return (
    <section id="about" className="section container">
      <h2 className="section__title section__title--left">
        About <span>Me</span>
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '2.5rem' }}>
        <p style={{ fontSize: 'clamp(1.15rem, 2vw, 1.45rem)', color: 'var(--white-color)', lineHeight: '1.6', maxWidth: '820px', fontWeight: '400' }}>
          Final year undergraduate at the University of Moratuwa specializing in electronic and telecommunication engineering. Passionate about leveraging technical knowledge to develop innovative solutions for real-world challenges.
        </p>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3.5rem' }}>
          <div>
            <h4 style={{ color: 'var(--first-color)', marginBottom: '1.5rem', fontSize: '0.78rem', letterSpacing: '0.14em', fontWeight: '600' }}>
              EDUCATION
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ paddingBlock: '1.25rem', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
                <p style={{ margin: '0 0 0.35rem 0', color: 'var(--white-color)', fontWeight: '600' }}>
                  B.Sc.Eng.(Hons.) in Electronic and Telecommunication Engineering
                </p>
                <p style={{ fontSize: 'var(--small-font-size)', margin: '0 0 0.25rem 0' }}>
                  University of Moratuwa • March 2023 – Present
                </p>
                <p style={{ fontSize: 'var(--smaller-font-size)', color: 'var(--first-color)', margin: 0 }}>
                  GPA: 3.59/4.0
                </p>
              </div>

              <div style={{ paddingBlock: '1.25rem', borderBottom: '1px solid var(--border-color)' }}>
                <p style={{ margin: '0 0 0.35rem 0', color: 'var(--white-color)', fontWeight: '600' }}>
                  Diploma of Education, English Language
                </p>
                <p style={{ fontSize: 'var(--small-font-size)', margin: 0 }}>
                  ICBT Campus • 2022
                </p>
              </div>

              <div style={{ paddingBlock: '1.25rem', borderBottom: '1px solid var(--border-color)' }}>
                <p style={{ margin: '0 0 0.35rem 0', color: 'var(--white-color)', fontWeight: '600' }}>
                  Advanced Level Examination
                </p>
                <p style={{ fontSize: 'var(--small-font-size)', margin: '0 0 0.25rem 0' }}>
                  Mahanama College Colombo • 2021
                </p>
                <p style={{ fontSize: 'var(--smaller-font-size)', color: 'var(--first-color)', margin: 0, lineHeight: '1.6' }}>
                  Score: 3A&apos;s (Science Stream) — Z-score: 2.3689 | District Rank: 83 | Island Rank: 301
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--first-color)', marginBottom: '1.5rem', fontSize: '0.78rem', letterSpacing: '0.14em', fontWeight: '600' }}>
              CORE SKILLS
            </h4>

            <ul style={{ display: 'flex', flexDirection: 'column', color: 'var(--text-color)' }}>
              {[
                'PCB Designing (Altium, KiCad)',
                'IoT & Embedded Systems',
                'Networking',
                'C++, Python, React, Next.js',
                '3D Modeling (SolidWorks)',
              ].map((skill, idx) => (
                <li
                  key={skill}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    paddingBlock: '1.05rem',
                    borderTop: idx === 0 ? '1px solid var(--border-color)' : 'none',
                    borderBottom: '1px solid var(--border-color)',
                    color: 'var(--white-color)',
                    fontSize: '0.98rem',
                  }}
                >
                  <i className="ri-arrow-right-s-line" style={{ color: 'var(--first-color)' }}></i>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
