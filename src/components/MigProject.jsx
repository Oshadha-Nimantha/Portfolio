import React, { useEffect, useState } from 'react';
import sdnGatewaysGif from '../assets/fyp/sdn-gateways.gif';
import problemDemoVideo from '../assets/fyp/problem-demo.mp4';
import architectureImg from '../assets/fyp/slide-0.png';
import testbedImg from '../assets/fyp/slide-1.png';
import gatewayLogImg from '../assets/fyp/slide-2.png';
import meshtasticAppImg from '../assets/fyp/slide-3.png';
import meshcoreAppImg from '../assets/fyp/slide-4.png';
import simulatorImg from '../assets/fyp/slide-5.png';
import reachabilityTimeImg from '../assets/fyp/slide-6.png';
import reachabilityMatrixImg from '../assets/fyp/reachability.png';
import desenseImg from '../assets/fyp/slide-7.png';

const objectives = [
  {
    num: '01',
    title: 'Scalable multi-gateway interworking',
    desc: 'Many gateways covering one area, adding more without touching end nodes.',
  },
  {
    num: '02',
    title: 'SDN-based gateway management',
    desc: 'One controller with a live view of every gateway and its forwarding rules.',
  },
  {
    num: '03',
    title: 'Emergency message prioritisation',
    desc: 'SOS traffic first, without letting fake SOS floods block the network.',
  },
  {
    num: '04',
    title: 'Evaluated on real hardware',
    desc: 'Lab and field tests on real LoRa boards, not only simulation.',
  },
];

const archFlow = [
  'A Meshtastic message arrives and is filtered, then rate-limited to 60 messages a minute.',
  'It waits in Queue A (up to 100 messages).',
  'The MeshCore side picks the right channel mapping and sends it as a native MeshCore message.',
  'Traffic the other way follows the same path through Queue B.',
  'Above it, the SDN controller handles monitoring, rule installation and loop prevention.',
];

const simSteps = [
  { num: '1', title: 'Start', desc: 'Meshtasticator, the Meshtastic simulator' },
  { num: '2', title: 'MeshCore mode', desc: 'Community-built meshcore_sim' },
  { num: '3', title: 'Dual mode', desc: 'Both meshes on one map, clock and path-loss model' },
  { num: '4', title: 'Gateway node', desc: 'MT + MC radios joined by MIG code' },
  { num: '5', title: 'GUI & placement', desc: 'Per-node settings, three placement modes, saved topologies' },
  { num: '6', title: 'Evaluation', desc: 'With vs without gateway, reachability over time' },
];

const sdnRules = [
  { rule: 'Gateway selection', condition: 'Assigned to this gateway', action: 'FORWARD' },
  { rule: 'Duplicate suppression', condition: 'Message already bridged', action: 'DROP' },
  { rule: 'Redundant forwarding', condition: 'Another gateway is assigned', action: 'SUPPRESS' },
  { rule: 'Emergency traffic', condition: 'Authorised high-priority message', action: 'PRIORITIZE' },
  { rule: 'Congestion', condition: 'Gateway overloaded', action: 'RATE LIMIT' },
  { rule: 'Failure recovery', condition: 'Primary gateway down', action: 'ACTIVATE BACKUP' },
];

const outageStates = [
  {
    state: 'Internet available',
    sub: 'Centralised control',
    status: 'online',
    items: ['Global network view', 'Dynamic rule updates', 'Coordinated forwarding'],
  },
  {
    state: 'Internet unavailable',
    sub: 'Autonomous operation',
    status: 'offline',
    items: ['Local bridging continues', 'Cached forwarding rules', 'Local duplicate suppression'],
  },
  {
    state: 'Internet restored',
    sub: 'Resynchronisation',
    status: 'online',
    items: ['Gateways reconnect', 'State sync', 'Updated forwarding rules'],
  },
];

const schedulerStages = [
  { label: 'Classify', detail: 'Tag P0, P1, P2' },
  { label: 'Admit', detail: 'Push-out, TTL' },
  { label: 'Schedule', detail: 'P0 first, capped' },
  { label: 'Send', detail: 'One at a time' },
];

const priorityClasses = [
  { tier: 'P0', name: 'Emergency', desc: 'SOS, emergency channel' },
  { tier: 'P1', name: 'Normal text', desc: 'Everyday chat' },
  { tier: 'P2', name: 'Background', desc: 'Position, telemetry' },
];

const tools = [
  'Python',
  'C++',
  'PlatformIO',
  'meshcore_py',
  'Meshtastic',
  'MQTT · Mosquitto',
  'FastAPI',
  'NTP',
  'LILYGO LoRa32',
];

const navItems = [
  { id: 'mig-problem', label: 'Problem' },
  { id: 'mig-architecture', label: 'Architecture' },
  { id: 'mig-results', label: 'Results' },
  { id: 'mig-sdn', label: 'SDN' },
];

export default function MigProject({ onBack, theme, toggleTheme }) {
  const [activeSection, setActiveSection] = useState('mig-problem');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      let current = navItems[0].id;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  return (
    <div className="mig-page" id="mig-top">
      {/* Top sticky navigation */}
      <header className="header blur-header">
        <nav className="nav container">
          <button
            type="button"
            className="nav__logo mig-logo-btn"
            onClick={() => onBack('#home')}
            aria-label="Back to portfolio home"
          >
            ON<span className="mig-logo-dot"></span>
          </button>

          <ul className="mig-nav-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`nav__link mig-nav-btn ${activeSection === item.id ? 'active-link' : ''}`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="nav__actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              <i className={theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line'}></i>
            </button>
            <button
              type="button"
              className="mig-back-btn"
              onClick={() => onBack('#projects')}
            >
              <i className="ri-arrow-left-line" aria-hidden="true"></i>
              All projects
            </button>
          </div>
        </nav>
      </header>

      <main className="mig-main">
        {/* Hero */}
        <section className="mig-hero">
          <div className="mig-hero__backdrop" aria-hidden="true">
            <div className="mig-hero__glow"></div>
            <div className="mig-hero__grid"></div>
            <div className="mig-hero__vignette"></div>
          </div>

          <div className="container mig-hero__inner">
            <div className="mig-hero__content">
              <p className="projects-eyebrow">Final Year Project</p>
              <h1 className="mig-hero__title">
                Meshtastic ⇄ MeshCore <strong>Interworking Gateway</strong>
              </h1>
              <p className="mig-hero__sub">
                Meshtastic / MeshCore Interworking for Disaster-Resilient LoRa Mesh Networks
              </p>
              <p className="mig-hero__lead">
                When a disaster takes mobile networks down, people fall back to off-grid LoRa radios.
                But they are split between two mesh firmwares, Meshtastic and MeshCore, that cannot
                hear each other. MIG is a gateway that bridges them, so a victim on one network can
                reach a rescue team on the other, without changing the firmware on anyone&apos;s device.
              </p>

              <div className="project-tags mig-meta-tags">
                <span className="project-tag project-tag--primary">In progress</span>
                <span className="project-tag project-tag--outline">Jun 2026 – Apr 2027</span>
                <span className="project-tag project-tag--outline">University of Moratuwa</span>
              </div>

              <div className="mig-tools">
                <h3 className="mig-tools__label">Tools &amp; Technologies</h3>
                <div className="mig-tools__list">
                  {tools.map((tool) => (
                    <span key={tool} className="mig-tool-chip">{tool}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mig-hero__media">
              <figure className="mig-figure">
                <div className="mig-media-real">
                  <img
                    src={sdnGatewaysGif}
                    alt="SDN-Integrated Gateways topology connecting Meshtastic and MeshCore networks"
                  />
                </div>
                <figcaption>With SDN-Integrated Gateways bridging Meshtastic and MeshCore meshes.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 01 · The Problem */}
        <section id="mig-problem" className="section container mig-section">
          <div className="mig-two">
            <div>
              <p className="projects-eyebrow">01 · The problem</p>
              <h2 className="mig-h2">Two mesh networks, one disaster</h2>
              <p className="mig-p">
                Meshtastic and MeshCore both run on LoRa, often on the same boards, yet a message sent
                on one never reaches the other. They use a different LoRa sync word, different message
                formats, and different addressing and routing. In a disaster, the community is split by
                which app they happened to install.
              </p>

              <h3 className="mig-h3">Who it helps</h3>
              <ul className="mig-bullets">
                <li>Victim ↔ rescue team, by area</li>
                <li>Rescue team ↔ rescue team</li>
                <li>Authority → everyone: short early warnings</li>
              </ul>
            </div>

            <figure className="mig-figure">
              <div className="mig-media-real">
                <video
                  src={problemDemoVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Meshtastic and MeshCore 6+6 mesh simulation animation"
                />
              </div>
              <figcaption>
                Without a gateway, messages stay inside their own mesh. With MIG in place, they cross over.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 02 · Objectives */}
        <section className="section container mig-section">
          <p className="projects-eyebrow">02 · Objectives</p>
          <h2 className="mig-h2">What the project sets out to do</h2>

          <div className="mig-objectives">
            {objectives.map((item) => (
              <div key={item.num} className="mig-objective">
                <span className="mig-objective__num">{item.num}</span>
                <h3 className="mig-objective__title">{item.title}</h3>
                <p className="mig-objective__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 · Architecture */}
        <section id="mig-architecture" className="section container mig-section">
          <p className="projects-eyebrow">03 · Architecture</p>
          <h2 className="mig-h2">Inside the gateway</h2>
          <p className="mig-p mig-p--intro">
            Two LoRa boards, one per protocol, run stock firmware and connect to the gateway host over USB serial.
          </p>

          <div className="mig-two mig-two--wide-left">
            <figure className="mig-figure">
              <div className="mig-media-real mig-media-real--light">
                <img src={architectureImg} alt="MIG Gateway Architecture diagram" loading="lazy" />
              </div>
              <figcaption>Gateway architecture with SDN Controller, Monitoring Dashboard, and Queue A/B.</figcaption>
            </figure>

            <ol className="mig-flow">
              {archFlow.map((step, i) => (
                <li key={step} className="mig-flow__item">
                  <span className="mig-flow__num">{i + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 04 · Hardware Prototype */}
        <section className="section container mig-section">
          <p className="projects-eyebrow">04 · Hardware prototype</p>
          <h2 className="mig-h2">A working gateway on real radios</h2>
          <p className="mig-p mig-p--intro">
            A Meshtastic user, the gateway and a MeshCore user on a lab bench. On the phones, each
            user receives the other network&apos;s messages, in both directions. This was the project&apos;s
            first deliverable.
          </p>

          <figure className="mig-figure" style={{ marginBottom: '2rem' }}>
            <div className="mig-media-real">
              <img src={testbedImg} alt="Single-gateway lab testbed with Meshtastic user, Raspberry Pi gateway, and MeshCore user" loading="lazy" />
            </div>
            <figcaption>Single-gateway testbed: Meshtastic User ↔ Gateway ↔ MeshCore User.</figcaption>
          </figure>

          <div className="mig-testbed-phones">
            <figure className="mig-figure">
              <div className="mig-media-real mig-media-real--phone">
                <img src={meshtasticAppImg} alt="Meshtastic ShortFast app showing bridged messages" loading="lazy" />
              </div>
              <figcaption>Meshtastic app (ShortFast)</figcaption>
            </figure>

            <figure className="mig-figure">
              <div className="mig-media-real mig-media-real--phone">
                <img src={meshcoreAppImg} alt="MeshCore Public channel app showing bridged messages" loading="lazy" />
              </div>
              <figcaption>MeshCore app (Public channel)</figcaption>
            </figure>

            <figure className="mig-figure">
              <div className="mig-media-real">
                <img src={gatewayLogImg} alt="Gateway terminal log running python run_bridge.py" loading="lazy" />
              </div>
              <figcaption>Gateway log while bridging</figcaption>
            </figure>
          </div>

          <dl className="mig-spec mig-spec--cols">
            <div className="mig-spec__row">
              <dt>Boards</dt>
              <dd>LILYGO LoRa32 (stock firmware)</dd>
            </div>
            <div className="mig-spec__row">
              <dt>Meshtastic</dt>
              <dd>ANZ SHORT_FAST · 918.875 MHz · 250 kHz · SF7 · CR 4/5</dd>
            </div>
            <div className="mig-spec__row">
              <dt>MeshCore</dt>
              <dd>NZ Narrow · 917.375 MHz · 62.5 kHz · SF7 · CR 4/5</dd>
            </div>
            <div className="mig-spec__row">
              <dt>Gateway</dt>
              <dd>Python on a laptop or Raspberry Pi · firmware built with C++ and PlatformIO</dd>
            </div>
          </dl>
        </section>

        {/* 05 · Simulation */}
        <section className="section container mig-section">
          <p className="projects-eyebrow">05 · Simulation</p>
          <h2 className="mig-h2">A dual-protocol simulator with a gateway node</h2>
          <p className="mig-p mig-p--intro">
            To test networks larger than a lab bench, the team joined the Meshtastic and MeshCore
            simulators so both meshes share one map, one clock and one radio model, then added a
            gateway node that runs the real MIG code.
          </p>

          <div className="mig-steps">
            {simSteps.map((step) => (
              <div key={step.num} className="mig-step">
                <span className="mig-step__num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          <figure className="mig-figure" style={{ marginTop: '2.5rem' }}>
            <div className="mig-media-real mig-media-real--light">
              <img src={simulatorImg} alt="Integrated dual-protocol simulator running both meshes and a gateway node" loading="lazy" />
            </div>
            <figcaption>The integrated simulator running both Meshtastic and MeshCore meshes with a gateway node.</figcaption>
          </figure>

          <dl className="mig-spec mig-spec--cols">
            <div className="mig-spec__row">
              <dt>Nodes</dt>
              <dd>15 Meshtastic + 15 MeshCore clients, 5 MeshCore repeaters, 1 gateway</dd>
            </div>
            <div className="mig-spec__row">
              <dt>Radios</dt>
              <dd>MT: SF7 · 250 kHz · 918.875 MHz · 20 dBm / MC: SF7 · 62.5 kHz · 917.375 MHz · 20 dBm</dd>
            </div>
            <div className="mig-spec__row">
              <dt>Traffic</dt>
              <dd>5 messages of 40 bytes per source · hop limit 7 · no duty-cycle limit</dd>
            </div>
            <div className="mig-spec__row">
              <dt>Path loss</dt>
              <dd>3GPP suburban macro, matching low-height</dd>
            </div>
          </dl>
        </section>

        {/* 06 · Results */}
        <section id="mig-results" className="section container mig-section">
          <p className="projects-eyebrow">06 · Results</p>
          <h2 className="mig-h2">The gateway doubles reach</h2>
          <p className="mig-p mig-p--intro">
            Each square is a source and destination pair. Without the gateway, nodes only reach their
            own protocol, about half of all pairs (~49%). With it, almost every pair connects (~100%).
          </p>

          <div className="mig-two">
            <figure className="mig-figure">
              <div className="mig-media-real mig-media-real--light">
                <img src={reachabilityMatrixImg} alt="Reachability matrix without gateway vs with gateway" loading="lazy" />
              </div>
              <figcaption>
                Reachability matrix: without gateway (left) vs with gateway (right).
              </figcaption>
            </figure>

            <figure className="mig-figure">
              <div className="mig-media-real mig-media-real--light">
                <img src={reachabilityTimeImg} alt="Network penetration over time comparing without gateway vs with gateway" loading="lazy" />
              </div>
              <figcaption>
                Delay-constrained reachability R(t): ~49% without gateway vs ~100% with gateway.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 07 · RF Desensitization */}
        <section className="section container mig-section">
          <div className="mig-two">
            <div>
              <p className="projects-eyebrow">07 · RF desensitization</p>
              <h2 className="mig-h2">Two radios, one box</h2>
              <p className="mig-p">
                A gateway puts a Meshtastic radio and a MeshCore radio side by side. When one
                transmits, it can make the other briefly &quot;deaf&quot;. We measured the extra packet loss
                against antenna spacing to find a safe distance.
              </p>
              <ul className="mig-bullets">
                <li>At 0.25 m apart, a weak receiver (−115 dBm) lost an extra 34% of packets.</li>
                <li>The loss falls quickly with distance: about 4% at 1.5 m, under 1% at 3 m.</li>
              </ul>
            </div>

            <figure className="mig-figure">
              <div className="mig-media-real mig-media-real--light">
                <img src={desenseImg} alt="Extra packet loss vs antenna spacing chart" loading="lazy" />
              </div>
              <figcaption>Extra packet loss vs antenna spacing at −115 dBm and −105 dBm.</figcaption>
            </figure>
          </div>
        </section>

        {/* 08 · SDN Control */}
        <section id="mig-sdn" className="section container mig-section">
          <div className="mig-head-inline">
            <div>
              <p className="projects-eyebrow">08 · SDN control</p>
              <h2 className="mig-h2">Many gateways, one controller</h2>
            </div>
            <span className="project-tag project-tag--primary">In progress</span>
          </div>

          <p className="mig-p mig-p--intro">
            When several gateways cover one area, the same message could be bridged several times.
            An SDN controller manages the gateways (never the end nodes) and sends each one simple
            rules. Each gateway works like an OpenFlow-style switch with a match → action flow table
            programmed by a FastAPI controller over MQTT on an Oracle Cloud VM.
          </p>

          <figure className="mig-figure" style={{ marginBottom: '2.5rem' }}>
            <div className="mig-media-real">
              <img src={sdnGatewaysGif} alt="SDN controller selecting one gateway to forward each message" loading="lazy" />
            </div>
            <figcaption>
              With SDN, the controller picks one gateway to forward each message, so overlapping gateways don&apos;t send duplicates.
            </figcaption>
          </figure>

          <div className="mig-rules">
            <div className="mig-rules__head">
              <span>Rule</span>
              <span>Condition</span>
              <span>Action</span>
            </div>
            {sdnRules.map((item) => (
              <div key={item.rule} className="mig-rules__row">
                <strong>{item.rule}</strong>
                <span>{item.condition}</span>
                <code>{item.action}</code>
              </div>
            ))}
          </div>

          <h3 className="mig-h3 mig-h3--spaced">When the Internet goes down</h3>
          <div className="mig-outage">
            {outageStates.map((item) => (
              <div key={item.state} className={`mig-outage__item mig-outage__item--${item.status}`}>
                <p className="mig-outage__state">{item.state}</p>
                <p className="mig-outage__sub">{item.sub}</p>
                <ul className="mig-bullets">
                  {item.items.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 09 · Emergency Prioritisation */}
        <section className="section container mig-section">
          <div className="mig-head-inline">
            <div>
              <p className="projects-eyebrow">09 · Emergency prioritisation</p>
              <h2 className="mig-h2">SOS first, but capped</h2>
            </div>
            <span className="project-tag project-tag--primary">In progress</span>
          </div>

          <p className="mig-p mig-p--intro">
            Research on post-disaster networks shows that a simple &quot;emergency always first&quot; rule lets
            SOS copies crowd out everything else. The proposed scheduler gives emergencies a fast lane
            with a cap, and shares the rest fairly by airtime.
          </p>

          <div className="mig-pipeline">
            {schedulerStages.map((stage, idx) => (
              <React.Fragment key={stage.label}>
                <div className="mig-stage">
                  <strong>{stage.label}</strong>
                  <span>{stage.detail}</span>
                </div>
                {idx < schedulerStages.length - 1 && (
                  <i className="ri-arrow-right-line mig-stage-arrow" aria-hidden="true"></i>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mig-priorities">
            {priorityClasses.map((cls) => (
              <div key={cls.tier} className="mig-priority">
                <code>{cls.tier}</code>
                <strong>{cls.name}</strong>
                <span>{cls.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="container mig-cta-wrap">
          <div className="mig-cta">
            <h2>Let&apos;s talk about the technology.</h2>
            <p>Interested in the research, technical architecture or potential applications?</p>
            <div className="hero__actions" style={{ justifyContent: 'center' }}>
              <a href="mailto:nimanthaklwo.22@uom.lk" className="hero__btn hero__btn--primary">
                Email me
              </a>
              <button
                type="button"
                className="hero__btn hero__btn--secondary"
                onClick={() => onBack('#projects')}
              >
                <i className="ri-arrow-left-line" aria-hidden="true"></i>
                Back to all projects
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
