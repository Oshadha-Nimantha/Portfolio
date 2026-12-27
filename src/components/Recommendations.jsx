import React, { useState } from 'react';

const recommendations = [
  {
    name: 'Thusitha Samarasekara',
    role: 'Chief Technology Officer at DiabSense | Firmware Architect | Senior Embedded Systems Engineer',
    relationship: 'Managed Oshadha directly',
    date: 'June 30, 2026',
    profileUrl: 'https://www.linkedin.com/in/thusitha-samarasekara-56563828b/', // Optional: paste Thusitha's LinkedIn profile URL here
    paragraphs: [
      'I had the pleasure of working with Oshadha during his internship at ExcelTech, where he demonstrated strong technical skills, a proactive attitude, and an impressive ability to tackle both hardware and firmware engineering challenges.',
      'During his internship, Oshadha made significant contributions to the development of our wearIMU platform. He successfully rearranged component placement and re-routed the PCB to resolve layout constraints while maintaining a practical design. His attention to detail and understanding of PCB design principles were evident throughout this work.',
      "In addition to his hardware contributions, Oshadha played an important role in the firmware development of the IMU data logging device. He contributed to the integration of USB-to-Serial functionality and USB Mass Storage support, helping to improve the device's usability and communication capabilities. He approached these tasks with enthusiasm, learned new concepts quickly, and consistently delivered high-quality work.",
      "What stood out most was Oshadha's willingness to take ownership of challenging tasks, his methodical approach to problem-solving, and his ability to work effectively within a multidisciplinary engineering team. He was always eager to learn, receptive to feedback, and committed to producing reliable solutions.",
      'I am confident that Oshadha has the technical ability and professional mindset to excel in his engineering career. I highly recommend him to any organization looking for a motivated and capable engineer, and I wish him every success in his future endeavors.',
    ],
  },
];

export default function Recommendations() {
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (index) => {
    setExpanded((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section id="recommendations" className="section container">
      <div className="recommendations-header">
        <div>
          <p className="projects-eyebrow">LinkedIn Endorsements</p>
          <h2 className="section__title section__title--left" style={{ marginBottom: 0 }}>
            Kind <span>Words</span>
          </h2>
        </div>

        <a
          href="https://www.linkedin.com/in/oshadhanim/details/recommendations/"
          target="_blank"
          rel="noreferrer"
          className="projects-toggle-btn"
        >
          <i className="ri-linkedin-fill"></i>
          View on LinkedIn
          <i className="ri-arrow-right-up-line"></i>
        </a>
      </div>

      <div
        className={`recommendations-grid ${
          recommendations.length === 1 ? 'recommendations-grid--single' : ''
        }`}
      >
        {recommendations.map((rec, index) => {
          const isExpanded = !!expanded[index];
          const hasMore = rec.paragraphs.length > 2;
          const visibleParagraphs =
            isExpanded || !hasMore ? rec.paragraphs : rec.paragraphs.slice(0, 2);

          return (
            <article key={index} className="glass-card rec-card">
              <div className="rec-card__header">
                <div className="rec-card__meta">
                  {rec.profileUrl ? (
                    <a
                      href={rec.profileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rec-card__name"
                    >
                      {rec.name}
                    </a>
                  ) : (
                    <h3 className="rec-card__name">{rec.name}</h3>
                  )}
                  <p className="rec-card__role">{rec.role}</p>
                  <p className="rec-card__rel">{rec.relationship}</p>
                </div>

                <span className="rec-card__date">{rec.date}</span>
              </div>

              <div className="rec-card__body">
                {visibleParagraphs.map((text, pIdx) => (
                  <p key={pIdx} className="rec-card__text">
                    {text}
                  </p>
                ))}

                {hasMore && (
                  <button
                    type="button"
                    className="rec-card__toggle"
                    onClick={() => toggleExpand(index)}
                  >
                    {isExpanded ? 'Show less' : 'Read full recommendation'}
                    <i className={isExpanded ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'}></i>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}