import React from 'react';

const toolkitItems = [
  { name: 'Altium', img: `${import.meta.env.BASE_URL}altium.svg` },
  { name: 'KiCad', img: 'https://cdn.simpleicons.org/kicad/ffffff' },
  { name: 'SolidWorks', img: 'https://cdn.simpleicons.org/dassaultsystemes/ffffff' },
  { name: 'LTspice', icon: 'ri-pulse-line' },
  { name: 'Multisim', icon: 'ri-dashboard-3-line' },
  { name: 'C++', img: 'https://cdn.simpleicons.org/cplusplus/ffffff' },
  { name: 'C', img: 'https://cdn.simpleicons.org/c/ffffff' },
  { name: 'Python', img: 'https://cdn.simpleicons.org/python/ffffff' },
  { name: 'React', img: 'https://cdn.simpleicons.org/react/ffffff' },
  { name: 'Next.js', img: 'https://cdn.simpleicons.org/nextdotjs/ffffff' },
  { name: 'Wireshark', img: 'https://cdn.simpleicons.org/wireshark/ffffff' },
  { name: 'Cisco', img: 'https://cdn.simpleicons.org/cisco/ffffff' },
  { name: 'Kali Linux', img: 'https://cdn.simpleicons.org/kalilinux/ffffff' },
  { name: 'Photoshop', icon: 'ri-image-edit-line' },
  { name: 'Canva', icon: 'ri-palette-line' },
  { name: 'Premiere Pro', icon: 'ri-film-line' },
];

export default function ToolkitMarquee() {
  const repeatedItems = [...toolkitItems, ...toolkitItems];

  return (
    <div className="toolkit-marquee" aria-label="Engineering toolkit">
      <div className="toolkit-marquee__track">
        {repeatedItems.map((tool, index) => (
          <div className="toolkit-marquee__item" key={`${tool.name}-${index}`}>
            {tool.img ? (
              <img
                src={tool.img}
                alt={tool.name}
                className="toolkit-marquee__icon"
                loading="lazy"
              />
            ) : (
              <i className={`${tool.icon} toolkit-marquee__remix`} aria-hidden="true"></i>
            )}
            <span className="toolkit-marquee__label">{tool.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
