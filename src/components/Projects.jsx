import React, { useState } from 'react';
import powerSupplyImg from '../assets/projects/Power_Supply.jpeg';
import weatherStationImg from '../assets/projects/Weather_Station.jpeg';
import networkImg from '../assets/projects/Network.jpeg';
import smartCartImg from '../assets/projects/Smart_Cart.jpeg';
import hikeBuddyImg from '../assets/projects/Hike_Buddy.jpeg';
import micromouseImg from '../assets/projects/MM.jpeg';
import glycoIqImg from '../assets/projects/Glyco_IQ.jpeg';
import zeroGImg from '../assets/projects/ZeroG.jpeg';
import mediBoxImg from '../assets/projects/Medi_Box.jpeg';
import pulseLinkImg from '../assets/projects/Pulse_Link.jpeg';
import migPreviewGif from '../assets/fyp/sdn-gateways.gif';

const featuredProjects = [
  {
    title: 'Meshtastic ⇄ MeshCore Interworking Gateway',
    badge: 'Final Year Project',
    description:
      'A cross-protocol gateway enabling interoperable communication between Meshtastic and MeshCore LoRa mesh networks over MQTT and embedded firmware.',
    tech: ['Python', 'C++', 'LoRa', 'MQTT'],
    link: '#project/mig',
    internal: true,
    media: migPreviewGif,
    icon: 'ri-base-station-line',
  },
  {
    title: 'Variable Voltage Linear Power Supply',
    badge: 'Hardware',
    description:
      'Designed and built a stable, adjustable DC power supply suited for diverse electronics applications, emphasizing reliability, ease of use, and safety.',
    tech: ['LTspice', 'Altium', 'SolidWorks'],
    link: 'https://github.com/yhnx/Power-Supply',
    media: powerSupplyImg,
    icon: 'ri-flashlight-line',
  },
  {
    title: 'IoT Weather Station',
    badge: 'IoT & Embedded',
    description:
      'An IoT-based weather station for real-time environmental monitoring using ESP32, Raspberry Pi, and BME280 sensor.',
    tech: ['MQTT', 'Python', 'Node-RED', 'C++', 'Git'],
    link: 'https://github.com/Oshadha-Nimantha/IoT_Weather_Station',
    media: weatherStationImg,
    icon: 'ri-temp-hot-line',
  },
  {
    title: 'UoM Network Design and Routing Protocol Design',
    badge: 'Networking',
    description:
      'Academic project presenting a hierarchical LAN design for UoM and the simulation of a secure link-state routing protocol, OSDRP.',
    tech: ['Packet Tracer', 'Python'],
    link: 'https://github.com/Oshadha-Nimantha/UoM-Network-Design-and-Routing-Protocol',
    media: networkImg,
    icon: 'ri-router-line',
  },
  {
    title: 'Smart Shopping Cart',
    badge: 'IoT & Web',
    description:
      'Web-based IoT application designed to modernize the retail shopping experience featuring a mobile interface and real-time dashboard.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Firebase', 'Platform IO'],
    link: 'https://github.com/Oshadha-Nimantha/SmartCart',
    media: smartCartImg,
    icon: 'ri-shopping-cart-2-line',
  },
];

const moreProjects = [
  {
    title: 'Hike Buddy',
    year: 'Hardware',
    description:
      'Multi-functional handheld survival device integrating torch, compass, water purity assessor, and SOS signalling.',
    tech: ['C++', 'Altium', 'SolidWorks'],
    link: 'https://github.com/yhnx/Hike-Buddy',
    media: hikeBuddyImg,
    icon: 'ri-compass-3-line',
  },
  {
    title: 'Micromouse',
    year: 'Robotics',
    description:
      'Autonomous Micromouse robot capable of efficiently navigating and solving mazes.',
    tech: ['C++', 'Git'],
    link: 'https://github.com/pasidunethmina/Micro-Mouse',
    media: micromouseImg,
    icon: 'ri-robot-2-line',
  },
  {
    title: 'Non-invasive Glucometer',
    year: 'AI / HealthTech',
    description:
      'Prototyped GlycoIQ, a smart non-invasive glucometer predicting blood glucose levels using image-based machine learning.',
    tech: ['TensorFlow', 'Python', 'Flutter', 'OpenCV'],
    link: 'https://github.com/yhnx/Glyco_IQ',
    media: glycoIqImg,
    icon: 'ri-heart-pulse-line',
  },
  {
    title: 'Zero Gravity Lifting Mechanism',
    year: 'Mechanical',
    description:
      'Counterbalanced mechanical system engineered to assist with lifting heavy objects with minimal effort.',
    tech: ['Altium', 'SolidWorks', 'C++', 'C'],
    link: 'https://github.com/HansaniKaumadi/Zero-Gravity-Lifting-Mechanism',
    media: zeroGImg,
    icon: 'ri-scales-3-line',
  },
  {
    title: 'Smart Medi Box',
    year: 'IoT',
    description:
      'IoT-enabled smart medicine box ensuring timely medication and optimal storage conditions.',
    tech: ['C++', 'Wokwi', 'Platform IO', 'MQTT'],
    link: 'https://github.com/Oshadha-Nimantha/Medi-Box',
    media: mediBoxImg,
    icon: 'ri-capsule-line',
  },
  {
    title: 'PulseLink',
    year: 'Software',
    description:
      'Real-time organ matching and hospital communication platform streamlining organ donation workflows.',
    tech: ['Next.js', 'TypeScript', 'Ballerina', 'Twilio'],
    link: 'https://github.com/PathumiRanasinghe/iwb25-469-pulselink',
    media: pulseLinkImg,
    icon: 'ri-hospital-line',
  },
  {
    title: 'SIG Micromouse',
    year: 'PCB',
    description:
      'Designed and developed a custom PCB to test IR sensors and Bluetooth modules for the Micromouse robot.',
    tech: ['Altium Designer'],
    link: 'https://github.com/Oshadha-Nimantha',
    media: null,
    icon: 'ri-cpu-line',
  },
];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="projects" className="section container projects-section">
      <div className="projects-header">
        <div>
          <p className="projects-eyebrow">WORK</p>
          <h2 className="section__title section__title--left projects-heading">
            Featured Projects &amp; <span>Engineering Work</span>
          </h2>
        </div>

        <button
          type="button"
          className="projects-toggle-btn"
          onClick={() => setShowAll((prev) => !prev)}
          aria-expanded={showAll}
          aria-controls="more-projects"
        >
          {showAll ? 'Show less' : 'All projects'}
          <i
            className={showAll ? 'ri-arrow-up-line' : 'ri-arrow-right-up-line'}
            aria-hidden="true"
          ></i>
        </button>
      </div>

      {/* Staggered 2-column featured grid */}
      <div className="projects-grid">
        {featuredProjects.map((project, index) => (
          <a
            key={project.title}
            href={project.link}
            {...(project.internal ? {} : { target: '_blank', rel: 'noreferrer' })}
            className={`project-item ${index % 2 === 1 ? 'project-item--offset' : ''}`}
          >
            <div className={`project-media ${project.media ? 'project-media--photo' : ''}`}>
              {project.media ? (
                <img
                  src={project.media}
                  alt={project.title}
                  className="project-media__img"
                  loading="lazy"
                />
              ) : (
                <div className="project-media__placeholder" aria-hidden="true">
                  <i className={project.icon}></i>
                  <span>Preview coming soon</span>
                </div>
              )}
            </div>

            <div className="project-body">
              <div className="project-title-row">
                <h3 className="project-title">{project.title}</h3>
                <span className="project-arrow" aria-hidden="true">
                  <i className="ri-arrow-right-up-line"></i>
                </span>
              </div>

              <p className="project-desc">{project.description}</p>

              <div className="project-tags">
                <span className="project-tag project-tag--primary">{project.badge}</span>
                <span className="project-tag project-tag--outline">
                  {project.tech.join(' · ')}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Expandable drawer for remaining projects */}
      {showAll && (
        <div id="more-projects" className="projects-drawer">
          <div className="projects-mini-grid">
            {moreProjects.map((project) => (
              <div key={project.title} className="mini-project">
                <div className={`mini-project__media ${project.media ? 'mini-project__media--photo' : ''}`}>
                  {project.media ? (
                    <img
                      src={project.media}
                      alt={project.title}
                      className="mini-project__img"
                      loading="lazy"
                    />
                  ) : (
                    <i className={project.icon} aria-hidden="true"></i>
                  )}
                </div>

                <div className="mini-project__head">
                  <h3 className="mini-project__title">{project.title}</h3>
                  <span className="mini-project__meta">{project.year}</span>
                </div>

                <p className="mini-project__desc">{project.description}</p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mini-project__link"
                >
                  View on GitHub <i className="ri-arrow-right-line" aria-hidden="true"></i>
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
