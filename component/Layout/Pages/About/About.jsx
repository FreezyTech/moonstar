"use client";

import Image from "next/image";
import { Award, Heart, Star, Users } from "lucide-react";

const team = [
  {
    name: "Arjun Sharma",
    role: "General Manager",
    img: "/photo/3.jpeg",
    bio: "20+ years crafting unforgettable luxury hospitality experiences.",
  },
  {
    name: "Priya Thapa",
    role: "Head of Hospitality",
    img: "/photo/3.jpeg",
    bio: "Ensures every guest feels at home from arrival to departure.",
  },
  {
    name: "Rohan Karki",
    role: "Executive Chef",
    img: "/photo/3.jpeg",
    bio: "Award-winning chef blending Nepali flavours with global cuisine.",
  },
  {
    name: "Sita Rai",
    role: "Events Coordinator",
    img: "/photo/3.jpeg",
    bio: "Transforms special occasions into timeless memories.",
  },
];

const stats = [
  { icon: <Star size={18} />, value: "15+", label: "Years of Excellence" },
  { icon: <Users size={18} />, value: "50k+", label: "Happy Guests" },
  { icon: <Award size={18} />, value: "30+", label: "Awards Won" },
  { icon: <Heart size={18} />, value: "100%", label: "Guest Satisfaction" },
];

const values = [
  {
    title: "Warm Hospitality",
    desc: "Every guest is treated like family with personalised attention.",
  },
  {
    title: "Timeless Luxury",
    desc: "Premium amenities and elegant spaces for ultimate comfort.",
  },
  {
    title: "Cultural Heritage",
    desc: "Rooted in Nepali tradition, blended with modern refinement.",
  },
  {
    title: "Culinary Excellence",
    desc: "World-class dining experiences crafted from local ingredients.",
  },
];

export default function About() {
  return (
    <div className="bg-[#320202] text-gray-800">
      {/* Hero */}


      {/* Story */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-36 md:px-12 md:pt-40 lg:flex lg:items-center lg:gap-16">
        <div className="lg:w-1/2">
          <p className="text-xs tracking-[0.3em] text-[#d6aa55] uppercase">
            Since 2009
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold leading-tight md:text-5xl text-[#d6aa55]">
            Where Every Stay<br />Becomes a Story
          </h2>
          <div className="mt-5 h-1 w-16 bg-[#d6aa55]" />
          <p className="mt-6 leading-8 text-white/80">
            Nestled beside the sacred Boudhanath Stupa, Moon Star was founded
            with a single dream — to offer guests an authentic Nepali experience
            wrapped in world-class luxury. Over 15 years, we have welcomed
            travellers from over 80 countries, offering not just rooms, but
            memories that last a lifetime.
          </p>
          <p className="mt-4 leading-8 text-white/80">
            From our handcrafted décor celebrating Newari artistry to our
            rooftop restaurant serving Himalayan-inspired cuisine, every detail
            at Moon Star reflects our passion for hospitality and heritage.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:mt-0 lg:w-1/2">
          <div className="relative h-64 overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/photo/3.jpeg"
              alt="Hotel interior"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative mt-8 h-64 overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/photo/3.jpeg"
              alt="Hotel view"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>


     

      {/* Bridge 2 – image + text side by side */}
      <section className="relative overflow-hidden">
        <div className="lg:flex">
          <div className="relative h-64 lg:h-80 lg:w-1/2">
            <Image src="/photo/3.jpeg" alt="Hotel view" fill className="object-cover" />
          </div>
          <div className="flex items-center bg-[#8b0000] lg:w-1/2 px-10 py-12">
            <div>
              <p className="text-xs tracking-[0.3em] text-[#d6aa55] uppercase">Our Promise</p>
              <h3 className="mt-2 font-serif text-3xl font-bold text-white">Crafted for Those Who Seek the Extraordinary</h3>
              <div className="mt-4 h-1 w-12 bg-[#d6aa55]" />
              <p className="mt-4 text-white/75 leading-7">From the moment you arrive, every detail is designed to exceed your expectations — blending Nepali heritage with contemporary luxury.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="text-center">
          <p className="text-xs tracking-[0.3em] text-[#d6aa55] uppercase">
            What We Stand For
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold md:text-5xl text-white">
            Our Core Values
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-[#d6aa55]" />
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <div
              key={v.title}
              className="group rounded-2xl border border-[#e8d5b0] bg-[#320202] p-8 shadow-sm transition hover:shadow-xl hover:-translate-y-1"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#8b0000] font-serif text-lg font-bold text-[#f2c14e]">
                {i + 1}
              </div>
              <h3 className="font-serif text-xl font-semibold text-white">{v.title}</h3>
              <p className="mt-2 text-sm leading-7 text-white/70">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

   

      {/* CTA */}
      <section className="relative overflow-hidden py-24 text-center">
        <Image
          src="/photo/3.jpeg"
          alt="Hotel ambience"
          fill
          className="object-cover brightness-30"
        />
        <div className="relative z-10 px-6">
          <p className="text-xs tracking-[0.3em] text-[#d6aa55] uppercase">
            Experience Moon Star
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-white md:text-5xl">
            Ready for an Unforgettable Stay?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Book your room today and let us create memories that will last a
            lifetime.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="/Rooms"
              className="rounded-full bg-[#d6aa55] px-10 py-4 text-sm font-semibold tracking-widest text-white transition hover:bg-[#b8902e]"
            >
              EXPLORE ROOMS
            </a>
            <a
              href="/contact"
              className="rounded-full border border-white px-10 py-4 text-sm font-semibold tracking-widest text-white transition hover:bg-white hover:text-gray-900"
            >
              CONTACT US
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
