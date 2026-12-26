import React, { useState } from 'react';

const INITIAL_VISIBLE = 4;

const items = [
  {
    title: "Machine Learning Specialization",
    issuer: "DeepLearning.AI • Stanford University",
    date: "Jun – Jul 2026",
    description: "3-course specialization covering supervised learning, neural networks, and reinforcement learning.",
    icon: "ri-brain-line",
    type: "Certificates",
    courses: [
      {
        title: "Supervised Machine Learning: Regression and Classification",
        date: "Jun 2026",
        credential: "Credential ID: UJDZWOFU698K"
      },
      {
        title: "Advanced Learning Algorithms",
        date: "Jul 2026",
        credential: "Credential ID: 0UU2Y3NYMOIA"
      },
      {
        title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
        date: "Jul 2026",
        credential: "Credential ID: 1M03A773FGPY"
      }
    ]
  },
  {
    title: "Offensive Cyber Security Technician Course",
    issuer: "Sri Bharathee Nenasala Peradeniya",
    date: "Jun 2026",
    description: "Completed the Offensive Cyber Security Technician Course.",
    icon: "ri-shield-keyhole-line",
    type: "Certificates"
  },
  {
    title: "AWS AI Practitioner Challenge",
    issuer: "Udacity",
    date: "May 2026",
    description: "Participated in the AWS AI Practitioner Challenge.",
    icon: "ri-amazon-line",
    type: "Certificates"
  },
  {
    title: "Networking Basics",
    issuer: "Cisco",
    date: "Dec 2025",
    description: "Successfully completed the Networking Basics course by Cisco.",
    icon: "ri-router-line",
    type: "Certificates"
  },
  {
    title: "SystemVerilog for ASIC/FPGA Design & Simulation",
    issuer: "Skill Surf",
    date: "Jun 2025",
    description: "Course on SystemVerilog for ASIC and FPGA Design and Simulation.",
    icon: "ri-cpu-line",
    type: "Certificates"
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    date: "Jul 2025",
    description: "Successfully completed the Introduction to Cybersecurity course by Cisco.",
    icon: "ri-shield-check-line",
    type: "Certificates"
  },
  {
    title: "Python for Beginners",
    issuer: "University of Moratuwa",
    date: "Sep 2022",
    description: "Skills: Python (Programming Language). Credential ID YKtt4nnCAY.",
    icon: "ri-code-box-line",
    type: "Certificates"
  },
  {
    title: "1st Runners-Up – IESL RoboGames 2024 (University Category)",
    issuer: "Dept. of CSE, UoM & IESL",
    date: "2024",
    description: "Achieved 1st Runners-Up position in the IESL RoboGames 2024.",
    icon: "ri-medal-fill",
    type: "Awards"
  },
  {
    title: "Finalists – SLIoT Challenge 2025 (Open Category)",
    issuer: "Dept. of CSE, UoM, IESL & Mobitel",
    date: "2025",
    description: 'Team "Synop" emerged as finalists with our innovative health-tech project — Glyco-iQ.',
    icon: "ri-award-fill",
    type: "Awards"
  },
  {
    title: "Finalists (5th Place) – SPARK Challenge 2025",
    issuer: "Dept. of ENTC, University of Moratuwa",
    date: "2025",
    description: "Achieved 5th place in the SPARK Challenge.",
    icon: "ri-medal-fill",
    type: "Awards"
  },
  {
    title: "Participated in Micromouse Robotics competition - Blitz 2025",
    issuer: "AIESEC @ Saegis Campus",
    date: "2025",
    description: "Successfully completed both search run and fast run with our Micromouse robot, Plonix 1.0.",
    icon: "ri-robot-2-fill",
    type: "Awards"
  },
  {
    title: "Participated in the Innovate with Ballerina Coding Challenge 2025",
    issuer: "IEEE Student Branch, UoM & WSO2",
    date: "2025",
    description: "Certificate of Participation. Helped strengthen skills in Ballerina and integration technologies.",
    icon: "ri-trophy-fill",
    type: "Awards"
  }
];

export default function Certificates() {
  const [filter, setFilter] = useState('Certificates');
  const [expanded, setExpanded] = useState(false);
  const [openSpec, setOpenSpec] = useState(null);

  const certsCount = items.filter((i) => i.type === 'Certificates').length;
  const awardsCount = items.filter((i) => i.type === 'Awards').length;

  const filteredItems = items.filter((item) => item.type === filter);
  const visibleItems = expanded ? filteredItems : filteredItems.slice(0, INITIAL_VISIBLE);
  const hasMore = filteredItems.length > INITIAL_VISIBLE;

  const handleTabChange = (category) => {
    setFilter(category);
    setExpanded(false);
  };

  return (
    <section id="awards" className="section container">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.5rem', marginBottom: '2rem' }}>
        <h2 className="section__title section__title--left" style={{ marginBottom: 0 }}>
          Certificates <span>&amp; Awards</span>
        </h2>

        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {[
            { name: 'Certificates', count: certsCount },
            { name: 'Awards', count: awardsCount },
          ].map(({ name, count }) => (
            <button
              key={name}
              type="button"
              onClick={() => handleTabChange(name)}
              style={{
                background: 'none',
                color: filter === name ? 'var(--white-color)' : 'var(--text-color)',
                borderBottom: `2px solid ${filter === name ? 'var(--first-color)' : 'transparent'}`,
                padding: '0.35rem 0',
                cursor: 'pointer',
                fontFamily: 'var(--body-font)',
                fontSize: 'var(--small-font-size)',
                fontWeight: filter === name ? '600' : '400',
                transition: 'all 0.25s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              {name}
              <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>({count})</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="grid"
        style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          columnGap: '3.5rem',
          rowGap: 0,
          borderTop: '1px solid var(--border-color)',
        }}
      >
        {visibleItems.map((item, index) => (
          <div
            key={`${filter}-${item.title}-${index}`}
            style={{
              display: 'flex',
              gap: '1.15rem',
              alignItems: 'flex-start',
              paddingBlock: '1.5rem',
              borderBottom: '1px solid var(--border-color)',
              animation: 'fadeIn 0.3s ease forwards',
            }}
          >
            <i
              className={item.icon}
              style={{
                fontSize: '1.3rem',
                color: 'var(--first-color)',
                paddingTop: '0.15rem',
                flexShrink: 0,
              }}
              aria-hidden="true"
            ></i>

            <div style={{ width: '100%' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem 0.75rem', marginBottom: '0.3rem' }}>
                <h3 style={{ fontSize: 'var(--h3-font-size)', color: 'var(--white-color)', margin: 0, fontWeight: '600', lineHeight: '1.35' }}>
                  {item.title}
                </h3>
                {item.courses && (
                  <span style={{
                    fontSize: '0.68rem',
                    fontWeight: '600',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--black-color)',
                    background: 'var(--first-color)',
                    padding: '0.18rem 0.55rem',
                    borderRadius: '999px',
                  }}>
                    Specialization
                  </span>
                )}
              </div>
              <p style={{ color: 'var(--first-color)', fontSize: 'var(--small-font-size)', fontWeight: '500', margin: '0 0 0.4rem 0' }}>
                {item.issuer} <span style={{ color: 'var(--text-color)', margin: '0 0.4rem' }}>|</span> <span style={{ color: 'var(--text-color)' }}>{item.date}</span>
              </p>
              <p style={{ color: 'var(--text-color)', fontSize: '0.86rem', margin: 0, lineHeight: '1.55' }}>
                {item.description}
              </p>

              {item.courses && (
                <div style={{ marginTop: '0.75rem' }}>
                  <button
                    type="button"
                    onClick={() => setOpenSpec(openSpec === item.title ? null : item.title)}
                    aria-expanded={openSpec === item.title}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: 'var(--first-color)',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                    }}
                  >
                    {openSpec === item.title ? 'Hide courses' : `View ${item.courses.length} courses`}
                    <i className={openSpec === item.title ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'}></i>
                  </button>

                  {openSpec === item.title && (
                    <ul style={{
                      marginTop: '0.75rem',
                      paddingLeft: '1rem',
                      borderLeft: '2px solid var(--first-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.65rem',
                      animation: 'fadeIn 0.25s ease forwards',
                    }}>
                      {item.courses.map((course) => (
                        <li key={course.title} style={{ listStyle: 'none' }}>
                          <p style={{ margin: '0 0 0.1rem 0', color: 'var(--white-color)', fontSize: '0.85rem', fontWeight: '500', lineHeight: '1.35' }}>
                            {course.title}
                          </p>
                          <p style={{ margin: 0, color: 'var(--text-color)', fontSize: '0.76rem' }}>
                            {course.date} · {course.credential}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {hasMore && (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginTop: '1.75rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-color)' }}>
            Showing {visibleItems.length} of {filteredItems.length} {filter.toLowerCase()}
          </span>

          <button
            type="button"
            className="projects-toggle-btn"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
          >
            {expanded ? 'Show less' : `Show all ${filteredItems.length}`}
            <i
              className={expanded ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}
              aria-hidden="true"
            ></i>
          </button>
        </div>
      )}
    </section>
  );
}
