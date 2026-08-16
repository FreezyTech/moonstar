"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const ReservationModal = dynamic(() => import("../Pages/Rooms/ReservationModal"), {
  ssr: false,
  loading: () => null,
});

const Instagram = ({ size = 15 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
const Facebook = ({ size = 15 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const Twitter = ({ size = 15 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.7 5.5 4.4 9 4.5-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.7z" />
  </svg>
);

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Rooms", href: "/Rooms" },
  { name: "Dining", href: "/Dining" },
  { name: "About", href: "/About" },
  { name: "Contact", href: "/contact" },
];

const socials = [
  { icon: Facebook, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Twitter, href: "#" },
];

export default function Footer() {
  const [showReservation, setShowReservation] = useState(false);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const schedule = window.requestIdleCallback
      ? window.requestIdleCallback(() => setShowMap(true))
      : window.setTimeout(() => setShowMap(true), 500);

    return () => {
      if (window.cancelIdleCallback) {
        window.cancelIdleCallback(schedule);
      } else {
        window.clearTimeout(schedule);
      }
    };
  }, []);

  return (
    <footer className="bg-[#1a0202] text-white border-t border-white/8">
      <div className="max-w-[1250px] mx-auto px-6 md:px-16 lg:px-24 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Image src="/images/logo/logo.png" alt="Moon Star Logo" width={110} height={110} className="rounded-full" />
              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.15em] text-white">MOON STAR</p>
                <p className="text-[10px] tracking-[0.22em] text-[#d6aa55]">LUXURY STAY</p>
              </div>
            </div>
            <p className="text-xs text-white/50 leading-6 mb-4">
              Experience Moonstar Hotel in Nepal  where elegance, comfort, and timeless luxury come together
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href }, i) => (
                <a key={i} href={href}
                  className="p-2.5 rounded-full bg-white/5 border border-white/10 text-[#d6aa55] hover:bg-[#d6aa55] hover:text-[#1a0f08] hover:border-[#d6aa55] transition-all duration-300">
                  <Icon />
                </a>
              ))}
              <a href="#"
                className="p-2.5 rounded-full bg-white/5 border border-white/10 text-[#d6aa55] hover:bg-[#d6aa55] hover:text-[#1a0f08] hover:border-[#d6aa55] transition-all duration-300">
                <span className="text-xs font-bold leading-none px-0.5">in</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] uppercase tracking-[5px] text-[#d6aa55] font-bold mb-3">Explore</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}
                    className="text-sm text-white/60 hover:text-[#d6aa55] transition-colors duration-200 tracking-wide">
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <button onClick={() => setShowReservation(true)}
                  className="text-sm text-white/60 hover:text-[#d6aa55] transition-colors duration-200 tracking-wide">
                  Book a Room
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] uppercase tracking-[5px] text-[#d6aa55] font-bold mb-3">Contact</p>
            <ul className="space-y-2 text-xs text-white/60 leading-6">
              <li>📍 P97F+946 pahelo pul, Gokarneshwor 44600</li>
              <li>📞 +9779863318572</li>
              <li>✉️ reservation@moonstar.com</li>
              <li>🕐 Check-in: 2:00 PM &nbsp;|&nbsp; Check-out: 12:00 PM</li>
            </ul>
            <button onClick={() => setShowReservation(true)}
              className="mt-4 inline-block rounded-full border border-[#d6aa55] px-5 py-2 text-xs font-semibold tracking-[0.15em] text-[#d6aa55] hover:bg-[#d6aa55] hover:text-white transition-all duration-300">
              RESERVE NOW
            </button>
          </div>

          {/* Mini Map */}
         <div>
  <p className="text-[10px] uppercase tracking-[5px] text-[#d6aa55] font-bold mb-3">
    Find Us
  </p>

  <div className="rounded-xl overflow-hidden border border-white/10 h-[130px] relative">
    {showMap ? (
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7064.25043137189!2d85.37019747379382!3d27.713419925226678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1b0076d16fc1%3A0x4fd5a7a17bd62586!2sHotel%20Moon%20Star!5e0!3m2!1sen!2snp!4v1781815725699!5m2!1sen!2snp"
        width="100%"
        height="100%"
        style={{
          border: 0,
          filter: "invert(90%) hue-rotate(180deg) saturate(0.7)",
        }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Hotel Moon Star Location"
      />
    ) : (
      <div className="flex h-full w-full items-center justify-center bg-white/5 text-[10px] uppercase tracking-[3px] text-[#d6aa55]">
        Loading map...
      </div>
    )}
  </div>

  <a
    href="https://maps.google.com/?q=Hotel+Moon+Star+Kathmandu"
    target="_blank"
    rel="noreferrer"
    className="mt-3 flex items-center justify-center gap-2 h-10 bg-white/5 border border-white/10 rounded-xl text-[10px] uppercase tracking-[3px] font-bold text-[#d6aa55] hover:bg-[#d6aa55]/10 hover:border-[#d6aa55]/40 transition-all duration-300"
  >
    📍 Open in Maps
  </a>
</div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8 px-6 md:px-16 lg:px-24 py-3">
        <div className="max-w-[1250px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/30 tracking-widest uppercase">
          <p>© {new Date().getFullYear()}  Hotel MoonStar . All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-[#d6aa55] transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-[#d6aa55] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>

      {showReservation && <ReservationModal onClose={() => setShowReservation(false)} />}
    </footer>
  );
}
