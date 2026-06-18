"use client";

import { useState } from "react";
import { X } from "lucide-react";

const dayPrices = { "101": 3000, "102": 2200, "103": 4500, "104": 5200 };
const nightPrices = { "201": 5000, "202": 8000, "203": 6500, "204": 12000 };

export default function ReservationModal({ room, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    stayType: room?.category || "day",
    acType: room?.ac ? "ac" : "non-ac",
    checkIn: "",
    checkOut: "",
  });

  const priceMap = form.stayType === "day" ? dayPrices : nightPrices;
  const prices = Object.entries(priceMap);

  const nights =
    form.checkIn && form.checkOut
      ? Math.max(
          0,
          Math.ceil(
            (new Date(form.checkOut) - new Date(form.checkIn)) /
              (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  const perNight = room ? room.price : 0;
  const total = nights * perNight;

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSend = () => {
    const msg = [
      `🏨 *Reservation Request – Moon Star Hotel*`,
      ``,
      `👤 *Name:* ${form.name}`,
      `📧 *Email:* ${form.email}`,
      `📞 *Phone:* ${form.phone}`,
      `🌙 *Stay Type:* ${form.stayType === "day" ? "Day Stay" : "Night Stay"}`,
      `❄️ *Room Type:* ${form.acType === "ac" ? "AC" : "Non-AC"}`,
      room ? `🛏️ *Room:* ${room.title} (#${room.roomNumber})` : "",
      `📅 *Check-in:* ${form.checkIn}`,
      `📅 *Check-out:* ${form.checkOut}`,
      nights > 0 ? `🌙 *Nights:* ${nights}` : "",
      nights > 0 ? `💰 *Total:* NPR ${total.toLocaleString()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/9779865382699?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  const inputCls =
    "w-full rounded-lg bg-[#1a0000] border border-[rgba(200,147,34,.3)] px-3 py-2.5 text-[13px] text-white placeholder-[#555] focus:outline-none focus:border-[#f4c040] transition";

  const selectCls =
    "w-full rounded-lg bg-[#1a0000] border border-[rgba(200,147,34,.3)] px-3 py-2.5 text-[13px] text-white focus:outline-none focus:border-[#f4c040] transition";

  const labelCls = "text-[10px] uppercase tracking-[2px] text-[#c89322] mb-1 block";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,.85)", backdropFilter: "blur(6px)" }}
    >
      <div
        className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl p-6"
        style={{
          background: "linear-gradient(160deg,#2a0505 0%,#180000 100%)",
          border: "1px solid rgba(180,110,10,.4)",
          boxShadow: "0 30px 80px rgba(0,0,0,.9)",
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-[#888] hover:text-[#f4c040] transition"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="mb-5 text-center">
          <p className="text-[10px] uppercase tracking-[4px] text-[#c89322]">
            ✦ Moon Star Hotel ✦
          </p>
          <h2
            className="font-serif text-[22px] font-black uppercase tracking-[2px]"
            style={{
              background:
                "linear-gradient(135deg,#ffe07a 0%,#f4c040 50%,#c8880a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Reserve Now
          </h2>
          {room && (
            <p className="mt-1 text-[11px] text-[#c89322]">{room.title}</p>
          )}
        </div>

        <div className="flex flex-col gap-4">
          {/* Full Name */}
          <div>
            <label className={labelCls}>Full Name</label>
            <input
              className={inputCls}
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
            />
          </div>

          {/* Email */}
          <div>
            <label className={labelCls}>Email</label>
            <input
              type="email"
              className={inputCls}
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </div>

          {/* Phone */}
          <div>
            <label className={labelCls}>Phone Number</label>
            <input
              type="tel"
              className={inputCls}
              placeholder="+977 XXXXXXXXXX"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
            />
          </div>

          {/* Stay Type + AC Type */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Stay Type</label>
              <select
                className={selectCls}
                value={form.stayType}
                onChange={(e) => set("stayType", e.target.value)}
              >
                <option value="day">Day Stay</option>
                <option value="night">Night Stay</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Room Type</label>
              <select
                className={selectCls}
                value={form.acType}
                onChange={(e) => set("acType", e.target.value)}
              >
                <option value="ac">AC</option>
                <option value="non-ac">Non-AC</option>
              </select>
            </div>
          </div>

          {/* Price Reference */}
          <div
            className="rounded-lg p-3"
            style={{ border: "1px solid rgba(200,147,34,.2)", background: "rgba(0,0,0,.3)" }}
          >
            <p className="mb-2 text-[10px] uppercase tracking-[2px] text-[#c89322]">
              {form.stayType === "day" ? "Day" : "Night"} Room Prices
            </p>
            <div className="grid grid-cols-2 gap-1">
              {prices.map(([num, price]) => (
                <div key={num} className="flex justify-between text-[11px]">
                  <span className="text-[#888]">Room #{num}</span>
                  <span className="text-[#f4c040] font-bold">
                    NPR {price.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Check-in / Check-out */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Check-in</label>
              <input
                type="date"
                className={inputCls}
                value={form.checkIn}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => set("checkIn", e.target.value)}
              />
            </div>
            <div>
              <label className={labelCls}>Check-out</label>
              <input
                type="date"
                className={inputCls}
                value={form.checkOut}
                min={form.checkIn || new Date().toISOString().split("T")[0]}
                onChange={(e) => set("checkOut", e.target.value)}
              />
            </div>
          </div>

          {/* Total */}
          {nights > 0 && (
            <div
              className="flex items-center justify-between rounded-lg px-4 py-3"
              style={{
                background: "rgba(200,147,34,.1)",
                border: "1px solid rgba(200,147,34,.3)",
              }}
            >
              <span className="text-[11px] uppercase tracking-[2px] text-[#c89322]">
                {nights} {nights === 1 ? "night" : "nights"} × NPR{" "}
                {perNight.toLocaleString()}
              </span>
              <span className="font-serif text-[16px] font-black text-[#f4c040]">
                NPR {total.toLocaleString()}
              </span>
            </div>
          )}

          {/* Send via WhatsApp */}
          <button
            onClick={handleSend}
            disabled={!form.name || !form.phone || !form.checkIn || !form.checkOut}
            className="mt-1 flex h-[44px] w-full items-center justify-center gap-2 rounded-xl text-[12px] font-black uppercase tracking-[2px] text-black transition-all duration-300 hover:scale-[1.02] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background:
                "linear-gradient(135deg,#ffe07a 0%,#f0c030 40%,#c88010 100%)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,.4), 0 8px 24px rgba(200,140,10,.4)",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.556 4.112 1.529 5.842L.057 23.25a.75.75 0 0 0 .914.914l5.408-1.472A11.955 11.955 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.714 9.714 0 0 1-4.963-1.36l-.357-.213-3.7 1.006 1.007-3.701-.213-.356A9.714 9.714 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
            </svg>
            Send via WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
