"use client";

import Image from "next/image";
import { useState } from "react";

interface Logo {
  name: string;
  src: string;
  width?: number;
}

const logos: Logo[][] = [
  [
    { name: "iTech Support", src: "/itechsupport.webp", width: 110 },
    { name: "OneClick",      src: "/oneclick.webp",    width: 100 },
    { name: "Sanskar",       src: "/sanskar.jpg",      width: 100 },
    { name: "eScan",         src: "/escan.jpeg",       width: 90  },
  ],
  [
    { name: "eScan",         src: "/escan.jpeg",       width: 90  },
    { name: "Sanskar",       src: "/sanskar.jpg",      width: 100 },
    { name: "OneClick",      src: "/oneclick.webp",    width: 100 },
    { name: "iTech Support", src: "/itechsupport.webp", width: 110 },
  ],
];

function LogoCell({ logo }: { logo: Logo }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center justify-center h-[110px] overflow-hidden cursor-pointer"
      style={{ borderRight: '1px solid #dce8f0' }}
    >
      {/* Hover bg */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ opacity: hovered ? 1 : 0, background: '#EAF1F5' }}
      />

      {/* Logo */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          opacity:    hovered ? 0 : 1,
          transform:  hovered ? 'translateY(-8px)' : 'translateY(0)',
          transition: 'opacity 0.35s ease, transform 0.35s ease',
        }}
      >
        <Image
          src={logo.src}
          alt={logo.name}
          width={logo.width ?? 100}
          height={40}
          className="object-contain"
          style={{ maxHeight: '38px', width: 'auto' }}
        />
      </div>

      {/* Name */}
      <span
        className="absolute text-sm font-semibold tracking-wide"
        style={{
          color:      '#00273D',
          opacity:    hovered ? 1 : 0,
          transform:  hovered ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 0.35s ease, transform 0.35s ease',
        }}
      >
        {logo.name}
      </span>
    </div>
  );
}

export default function Partners() {
  return (
    <div className="py-12 overflow-hidden" style={{ background: '#EAF1F5' }}>
      <p
        className="text-center text-lg tracking-[0.22em] uppercase mb-10 font-medium"
        style={{ color: '#7a9ab0' }}
      >
        Trusted by fast growing startups
      </p>

      <div style={{ borderTop: '1px solid #dce8f0' }}>
        {logos.map((row, rowIdx) => (
          <div
            key={rowIdx}
            className="grid grid-cols-4"
            style={{ borderBottom: '1px solid #dce8f0' }}
          >
            {row.map((logo, i) => (
              <LogoCell key={i} logo={logo} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}