"use client";

import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(135deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div className="max-w-7xl mx-auto px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

          {/* Brand — wider column */}
          <div className="md:col-span-4">
            <h2 className="text-white text-2xl font-bold mb-3 tracking-tight">
              Kaamhubs
            </h2>
            <p className="text-[#8099b8] text-sm leading-7 mb-7 max-w-xs">
              Connecting teams with the right talent through curated job experiences and smart hiring tools.
            </p>
            <p className="text-sm mb-6">
              <span className="text-white font-semibold">Need help? </span>
              <a
                href="mailto:info@kaamhubs.com"
                className="text-[#4da6ff] hover:text-blue-300 transition-colors"
              >
                info@kaamhubs.com
              </a>
            </p>

            <div className="flex gap-2">
              {[
                { icon: <Facebook size={15} />, label: 'Facebook'  },
                { icon: <Instagram size={15} />, label: 'Instagram' },
                { icon: <Twitter size={15} />, label: 'Twitter'   },
                { icon: <Linkedin size={15} />, label: 'LinkedIn'  },
              ].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#8099b8] transition-all hover:text-white hover:bg-white/10"
                  style={{ border: '1px solid #1e3550' }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1" />

          {/* Company */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase mb-5 text-[#4a6a80]">
              Company
            </h3>
            <ul className="space-y-3.5">
              {["About us", "Report a bug", "Careers"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-[#8099b8] hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase mb-5 text-[#4a6a80]">
              Resources
            </h3>
            <ul className="space-y-3.5">
              {["Help center", "Talent playbooks", "Blog", "Templates"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-[#8099b8] hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase mb-5 text-[#4a6a80]">
              Legal
            </h3>
            <ul className="space-y-3.5">
              {["Privacy policy", "Terms of service", "Cookie policy"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-[#8099b8] hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Divider */}
      <div style={{ borderTop: '1px solid #1a2f4a' }}>
        <div className="max-w-7xl mx-auto px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[#4a6a80] text-sm">
            © 2026 <span className="text-white font-semibold">Kaamhubs</span>. All rights reserved.
          </p>
          <p className="text-[#3a5570] text-xs">Made with ♥ in Nepal</p>
        </div>
      </div>
    </footer>
  );
}