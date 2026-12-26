import React from 'react';
import profileImg from '../assets/img1.png';
import ScrollReveal from './ScrollReveal';
import ToolkitMarquee from './ToolkitMarquee';

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* Background atmospheric glow + grid */}
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__glow"></div>
        <div className="hero__grid-bg"></div>
        <div className="hero__vignette"></div>
      </div>

      <div className="hero__inner container">
        {/* Left column: Headline, Description, Actions */}
        <div className="hero__content">
          <ScrollReveal delay={0}>
            <p className="hero__eyebrow">Oshadha Nimantha</p>
            <h1 className="hero__title">
              Building <strong>electronics</strong>
              <br />
              &amp; <strong>telecom</strong> systems
              <br />
              for the real world<span className="hero__dot">.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.18}>
            <p className="hero__description">
              Final-year Electronic &amp; Telecommunication Engineering
              undergraduate at the University of Moratuwa, working on PCB
              design, IoT &amp; embedded systems, and networking.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.32}>
            <div className="hero__actions">
              <a href="#contact" className="hero__btn hero__btn--primary">
                Contact Me
              </a>
              <a
                href={`${import.meta.env.BASE_URL}Oshadha_Nimantha_CV.pdf`}
                download="Oshadha_Nimantha_CV.pdf"
                className="hero__btn hero__btn--secondary"
              >
                Download CV <i className="ri-download-2-line" aria-hidden="true"></i>
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Right column: Portrait blended into backdrop */}
        <div className="hero__visual">
          <ScrollReveal delay={0.2}>
            <div className="hero__portrait-wrap">
              <img
                src={profileImg}
                alt="Oshadha Nimantha"
                className="hero__portrait"
              />
              <div className="hero__portrait-rim" aria-hidden="true"></div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Infinite looping toolkit ticker under hero */}
      <ToolkitMarquee />
    </section>
  );
}
