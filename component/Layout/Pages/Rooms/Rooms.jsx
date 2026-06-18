"use client";

import React, { useState } from "react";
import Link from "next/link";
import ReservationModal from "./ReservationModal";
import {
  Crown,
  User,
  Wifi,
  Coffee,
  Car,
  BedDouble,
  Bath,
  Tv,
  Wind,
  Sparkles,
  Sun,
  Moon,
  Users,
  Sofa,
  Utensils,
  AirVent,
  Hash,
  SlidersHorizontal,
} from "lucide-react";

const rooms = [
  {
    category: "day",
    roomNumber: "101",
    ac: true,
    title: "Day AC Room",
    subtitle: "Morning Comfort",
    price: 3000,
    size: "32 m²",
    capacity: "2 Guests",
    image: "/photo/2.jpeg",
    icon: Sun,
    badge: "Day Stay",
    amenities: [BedDouble, Wifi, Coffee, Tv, Bath],
  },

  {
    category: "day",
    roomNumber: "102",
    ac: false,
    title: "Day Non-AC Room",
    subtitle: "Morning Comfort",
    price: 2500,
    size: "32 m²",
    capacity: "2 Guests",
    image: "/photo/2.jpeg",
    icon: Sun,
    badge: "Day Stay",
    amenities: [BedDouble, Wifi, Coffee, Tv, Bath],
  },

  {
    category: "night",
    roomNumber: "201",
    ac: true,
    title: "Night AC Room",
    subtitle: "Peaceful Sleep",
    price: 5000,
    size: "32 m²",
    capacity: "2 Guests",
    image: "/photo/3.jpeg",
    icon: Moon,
    badge: "Night Stay",
    amenities: [BedDouble, Wifi, Coffee, Tv, Bath],
  },

  {
    category: "night",
    roomNumber: "202",
    ac: false,
    title: "Night Non-AC Room",
    subtitle: "Peaceful Sleep",
    price: 4500,
    size: "32 m²",
    capacity: "2 Guests",
    image: "/photo/3.jpeg",
    icon: Moon,
    badge: "Night Stay",
    amenities: [BedDouble, Wifi, Coffee, Tv, Bath],
  },

  {
    type: "photoFrame",
  },
];


const MAX_PRICE = 12000;

export default function RoomsSuites() {
  const [category, setCategory] = useState("all");
  const [acFilter, setAcFilter] = useState("all");
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const filtered = rooms.filter((r) => {
    if (!r.category) return false;
    if (category !== "all" && r.category !== category) return false;
    if (acFilter === "ac" && !r.ac) return false;
    if (acFilter === "non-ac" && r.ac) return false;
    if (r.price > maxPrice) return false;
    return true;
  });

  const dayRooms = filtered.filter((r) => r.category === "day");
  const nightRooms = filtered.filter((r) => r.category === "night");

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0e0000] px-5 py-16 md:px-10 lg:px-14">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_0%,#5a0505_0%,#1a0000_55%,#080000_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_90%,rgba(180,110,10,.18)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_20%_10%,rgba(180,110,10,.12)_0%,transparent_70%)]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg,#d4a520 0px,#d4a520 1px,transparent 1px,transparent 60px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1840px]">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="mb-3 font-sans text-[11px] uppercase tracking-[6px] text-[#c89322]">
            ✦ Day & Night Accommodations ✦
          </p>
          <h1
            className="font-serif text-[44px] font-black uppercase leading-none tracking-[3px] md:text-[66px] lg:text-[82px]"
            style={{
              background: "linear-gradient(135deg,#ffe07a 0%,#f4c040 35%,#c8880a 65%,#f0d060 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 6px 18px rgba(0,0,0,.9))",
            }}
          >
            Rooms &amp; Suites
          </h1>
          <div className="mx-auto mt-5 flex items-center justify-center gap-4">
            <span className="h-px w-32 bg-gradient-to-r from-transparent to-[#c89322]" />
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#f4c040">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
            <span className="h-px w-32 bg-gradient-to-l from-transparent to-[#c89322]" />
          </div>
        </div>
        {/* Main layout: filter left, content right */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          {/* Filter Sidebar */}
          <FilterSidebar
            category={category} setCategory={setCategory}
            acFilter={acFilter} setAcFilter={setAcFilter}
            maxPrice={maxPrice} setMaxPrice={setMaxPrice}
          />

          {/* Rooms content */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <p className="text-[13px] uppercase tracking-[3px] text-[#c89322]">
                  No rooms match your filters
                </p>
                <button
                  onClick={() => { setCategory("all"); setAcFilter("all"); setMaxPrice(MAX_PRICE); }}
                  className="mt-4 text-[11px] uppercase tracking-[2px] text-[#f4c040] underline"
                >
                  Clear filters
                </button>
              </div>
            ) : category === "all" ? (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((room, i) => <RoomCard key={i} room={room} onReserve={setSelectedRoom} />)}
                <PhotoFrameCard />
              </div>
            ) : (
              <>
                {dayRooms.length > 0 && (
                  <>
                    <CategoryTitle title="Day Rooms" icon={<Sun size={18} />} />
                    <div className="mb-14 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
                      {dayRooms.map((room, i) => <RoomCard key={i} room={room} onReserve={setSelectedRoom} />)}
                    </div>
                  </>
                )}
                {nightRooms.length > 0 && (
                  <>
                    <CategoryTitle title="Night Rooms" icon={<Moon size={18} />} />
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
                      {nightRooms.map((room, i) => <RoomCard key={i} room={room} onReserve={setSelectedRoom} />)}
                      <PhotoFrameCard />
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>

        <p className="mt-12 text-center text-[11px] uppercase tracking-[4px] text-[#6a4010]">
          ✦ Complimentary Breakfast · 24/7 Service · Valet Parking ✦
        </p>
      </div>

      {selectedRoom && (
        <ReservationModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
      )}
    </section>
  );
}

function FilterSidebar({ category, setCategory, acFilter, setAcFilter, maxPrice, setMaxPrice }) {
  const btnBase = "w-full rounded-lg px-4 py-2 text-[11px] font-bold uppercase tracking-[2px] transition-all duration-200";
  const active = "text-black";
  const inactive = "text-[#c89322] hover:text-[#f4c040]";

  return (
    <div
      className="w-full lg:w-[220px] lg:shrink-0 rounded-2xl p-5 flex flex-col gap-6"
      style={{
        background: "linear-gradient(160deg,#2a0505 0%,#180000 100%)",
        border: "1px solid rgba(180,110,10,.35)",
        boxShadow: "0 20px 50px rgba(0,0,0,.5)",
      }}
    >
      <div className="flex items-center gap-2 text-[#f4c040]">
        <SlidersHorizontal size={15} />
        <span className="font-serif text-[13px] font-black uppercase tracking-[3px]">Filters</span>
      </div>

      <span className="h-px bg-gradient-to-r from-transparent via-[#c89322] to-transparent" />

      {/* Category */}
      <div>
        <p className="mb-3 text-[10px] uppercase tracking-[3px] text-[#c89322]">Category</p>
        <div className="flex flex-col gap-2">
          {[["all", "All Rooms"], ["day", "Day Rooms"], ["night", "Night Rooms"]].map(([val, label]) => (
            <button
              key={val}
              onClick={() => setCategory(val)}
              className={`${btnBase} ${category === val ? active : inactive}`}
              style={category === val ? {
                background: "linear-gradient(135deg,#ffe07a 0%,#f0c030 40%,#c88010 100%)",
                boxShadow: "0 4px 14px rgba(200,140,10,.35)",
              } : {
                background: "rgba(255,255,255,.04)",
                border: "1px solid rgba(200,147,34,.2)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <span className="h-px bg-gradient-to-r from-transparent via-[#c89322]/40 to-transparent" />

      {/* AC */}
      <div>
        <p className="mb-3 text-[10px] uppercase tracking-[3px] text-[#c89322]">AC Type</p>
        <div className="flex flex-col gap-2">
          {[["all", "All"], ["ac", "AC"], ["non-ac", "Non-AC"]].map(([val, label]) => (
            <button
              key={val}
              onClick={() => setAcFilter(val)}
              className={`${btnBase} ${acFilter === val ? active : inactive}`}
              style={acFilter === val ? {
                background: "linear-gradient(135deg,#ffe07a 0%,#f0c030 40%,#c88010 100%)",
                boxShadow: "0 4px 14px rgba(200,140,10,.35)",
              } : {
                background: "rgba(255,255,255,.04)",
                border: "1px solid rgba(200,147,34,.2)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <span className="h-px bg-gradient-to-r from-transparent via-[#c89322]/40 to-transparent" />

      {/* Price */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[10px] uppercase tracking-[3px] text-[#c89322]">Max Price</p>
          <span className="text-[11px] font-bold text-[#f4c040]">NPR {maxPrice.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min={2000}
          max={MAX_PRICE}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#f4c040] cursor-pointer"
        />
        <div className="mt-1 flex justify-between text-[9px] text-[#6a4010]">
          <span>NPR 2,000</span>
          <span>NPR {MAX_PRICE.toLocaleString()}</span>
        </div>
      </div>

      <button
        onClick={() => { setCategory("all"); setAcFilter("all"); setMaxPrice(MAX_PRICE); }}
        className="mt-1 rounded-lg py-2 text-[10px] uppercase tracking-[2px] text-[#888] transition hover:text-[#f4c040]"
        style={{ border: "1px solid rgba(200,147,34,.15)" }}
      >
        Reset All
      </button>
    </div>
  );
}

function CategoryTitle({ title, icon }) {
  return (
    <div className="mb-7 flex items-center justify-center gap-4">
      <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#c89322]" />
      <div className="flex items-center gap-2 rounded-full border border-[#c89322]/40 bg-[#2a0000]/70 px-5 py-2 text-[#f4c040] shadow-[0_0_25px_rgba(200,147,34,.15)]">
        {icon}
        <h2 className="font-serif text-xl font-black uppercase tracking-[3px]">
          {title}
        </h2>
      </div>
      <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#c89322]" />
    </div>
  );
}

function RoomCard({ room, onReserve }) {
  const MainIcon = room.icon;

  return (
    <div
      className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_70px_rgba(0,0,0,.8),0_0_40px_rgba(200,147,34,.25)]"
      style={{
        background: "linear-gradient(160deg,#3a0a0a 0%,#200000 60%,#0e0000 100%)",
        border: "1px solid rgba(180,110,10,.35)",
        boxShadow: "0 20px 50px rgba(0,0,0,.6)",
      }}
    >
      {room.badge && (
        <div className="absolute left-4 top-4 z-20 flex items-center gap-1 rounded-full bg-gradient-to-r from-[#d4a520] to-[#f0c840] px-3 py-1 shadow-lg">
          <Sparkles size={11} className="text-black" />
          <span className="text-[10px] font-black uppercase tracking-[1.5px] text-black">
            {room.badge}
          </span>
        </div>
      )}

      <div className="relative h-[150px] overflow-hidden">
        <img
          src={room.image}
          alt={room.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#200000] via-[#20000066] to-transparent" />

        <div className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 backdrop-blur-sm">
          <span className="text-[11px] font-semibold tracking-widest text-[#f4c040]">
            {room.size}
          </span>
        </div>

        <div className="absolute left-3 bottom-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 backdrop-blur-sm">
          <Hash size={9} className="text-[#c89322]" />
          <span className="text-[10px] font-bold tracking-widest text-[#f4c040]">
            {room.roomNumber}
          </span>
        </div>
      </div>

      <div className="relative px-4 pb-4 pt-7 text-center">
        <div
          className="absolute left-1/2 top-0 flex h-[42px] w-[42px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
          style={{
            background: "linear-gradient(135deg,#5a1010 0%,#2a0000 100%)",
            border: "2px solid #f4c040",
            boxShadow:
              "0 0 0 4px rgba(244,192,64,.12), 0 8px 20px rgba(0,0,0,.6)",
          }}
        >
          <MainIcon size={17} className="text-[#f4c040]" />
        </div>

        <p className="mb-0.5 text-[8px] uppercase tracking-[2px] text-[#c89322]">
          {room.subtitle}
        </p>

        <h2
          className="font-serif text-[16px] font-black uppercase leading-tight tracking-[1px]"
          style={{
            background:
              "linear-gradient(135deg,#ffe07a 0%,#f4c040 50%,#c8880a 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 2px 6px rgba(0,0,0,.8))",
          }}
        >
          {room.title}
        </h2>

        <div className="mx-auto mt-1.5 flex items-center gap-2">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c89322]" />
          <span className="text-xs text-[#f4c040]">✦</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c89322]" />
        </div>

        <div className="mt-2 flex items-end justify-center gap-1">
          <span className="mt-0.5 self-start text-[9px] text-[#c89322]">
            NPR
          </span>

          <span className="font-serif text-[20px] font-black leading-none text-white">
            {room.price.toLocaleString()}
          </span>

          <span className="mb-0.5 self-end text-[10px] text-[#888]">
            / stay
          </span>
        </div>

        <div className="mt-0.5 flex items-center justify-center gap-2">
          <p className="text-[9px] uppercase tracking-widest text-[#a06820]">
            {room.capacity}
          </p>
          <span className="text-[#a06820]">·</span>
          <div className="flex items-center gap-1">
            <AirVent size={10} className={room.ac ? "text-[#60c8f4]" : "text-[#666]"} />
            <span className={`text-[9px] uppercase tracking-widest font-bold ${
              room.ac ? "text-[#60c8f4]" : "text-[#666]"
            }`}>
              {room.ac ? "AC" : "Non-AC"}
            </span>
          </div>
        </div>

        <div className="mx-auto mt-2 flex items-center justify-center gap-2">
          {room.amenities.map((Icon, i) => (
            <div
              key={i}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3a0a0a]"
              style={{ border: "1px solid rgba(200,147,34,.3)" }}
            >
              <Icon size={11} className="text-[#f4c040]" strokeWidth={2} />
            </div>
          ))}
        </div>

        <button
          onClick={() => onReserve(room)}
          className="mx-auto mt-3 flex h-[34px] w-full max-w-[180px] items-center justify-center rounded-lg text-[11px] font-black uppercase tracking-[2px] text-black transition-all duration-300 hover:scale-105 active:scale-95"
          style={{
            background:
              "linear-gradient(135deg,#ffe07a 0%,#f0c030 40%,#c88010 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,.4), 0 8px 24px rgba(200,140,10,.4)",
          }}
        >
          Reserve Now
        </button>
      </div>
    </div>
  );
}

function PhotoFrameCard() {
  return (
    <div
      className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl"
      style={{
        background: "linear-gradient(160deg,#3a0a0a 0%,#200000 60%,#0e0000 100%)",
        border: "1px solid rgba(180,110,10,.35)",
        boxShadow: "0 20px 50px rgba(0,0,0,.6)",
        minHeight: "320px",
      }}
    >
      <div
        className="absolute inset-4 rounded-xl"
        style={{ border: "1px dashed rgba(200,147,34,.3)" }}
      />
      <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#f4c040" strokeWidth="1.2">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="12" cy="10" r="3" />
          <path d="M3 20c2-4 4-6 9-6s7 2 9 6" />
        </svg>
        <p
          className="font-serif text-[15px] font-black uppercase tracking-[2px]"
          style={{
            background: "linear-gradient(135deg,#ffe07a 0%,#f4c040 50%,#c8880a 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          More Rooms
        </p>
        <p className="text-[10px] uppercase tracking-[2px] text-[#c89322]">
          Coming Soon
        </p>
        <Link
          href="/booking"
          className="mt-2 flex h-[34px] items-center justify-center rounded-lg px-5 text-[11px] font-black uppercase tracking-[2px] text-black transition-all duration-300 hover:scale-105 active:scale-95"
          style={{
            background: "linear-gradient(135deg,#ffe07a 0%,#f0c030 40%,#c88010 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,.4), 0 8px 24px rgba(200,140,10,.4)",
          }}
        >
          Enquire Now
        </Link>
      </div>
    </div>
  );
}
