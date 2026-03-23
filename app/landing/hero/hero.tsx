"use client";

import Link from "next/link";
import Image from "next/image";
import { Sparkles, Stars, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => { setIsVisible(true); }, []);

  return (
    <>
      <section
        id="hero"
        className="relative pt-28 pb-24 overflow-hidden"
        style={{ background: "linear-gradient(160deg, #EAF1F5 0%, #dce8f0 40%, #c8dce8 100%)" }}
      >
        {/* Decorative blobs */}
        <div className="absolute top-10 right-0 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #00273D, transparent)' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #B7CBD7, transparent)' }} />

        <div className="relative mx-auto max-w-4xl px-6 text-center">

          {/* Badge */}
          <div className={`inline-block mb-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border"
              style={{ background: '#fff', borderColor: '#B7CBD7', color: '#00273D' }}>
              <Sparkles className="w-3.5 h-3.5" />
              NEW: AI-POWERED SUGGESTIONS IS HERE!
            </span>
          </div>

          {/* Heading */}
          <h1 className={`text-4xl sm:text-6xl font-bold tracking-tight leading-tight transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ color: '#00273D' }}>
            Build a Job-Winning CV
            <br />
            <span style={{ color: '#00273D', opacity: 0.7 }}>in Minutes</span>
          </h1>

          {/* Sub */}
          <p className={`mx-auto mt-6 max-w-xl text-lg leading-relaxed transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ color: '#4a6a80' }}>
            No design skills needed. Choose from 7 professional templates.
            Free to start — powered by Kaamhubs.com
          </p>

          {/* CTAs */}
          <div className={`mt-10 flex justify-center gap-4 flex-wrap transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <Link
              href="/signup"
              className="group inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl"
              style={{ background: '#00273D', boxShadow: '0 8px 30px rgba(0,39,61,0.25)' }}
            >
              Start Building Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

    
        </div>
      </section>

      {/* Dashboard Preview */}
      <section style={{ paddingBottom: '5rem' }}>
        <div className="relative w-full max-w-5xl px-6 mx-auto pt-0 -mt-4">
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: '1px solid #B7CBD7', boxShadow: '0 30px 80px rgba(0,39,61,0.15)' }}
          >
            <Image
              src="/dashboard.png"
              alt="Dashboard Preview"
              width={1200}
              height={800}
              className="block w-full h-auto"
              priority
              unoptimized
            />
          </div>
        </div>
      </section>
    </>
  );
}