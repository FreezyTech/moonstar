export const metadata = {
  title: "Terms of Service | Moon Star Luxury Stay",
};

const sections = [
  {
    title: "Reservations & Payments",
    content:
      "All reservations require a valid credit card at the time of booking. Payment is charged upon check-in unless a prepaid rate is selected. Rates are quoted in USD and are subject to applicable taxes.",
  },
  {
    title: "Cancellation Policy",
    content:
      "Cancellations made 48 hours or more before check-in are fully refunded. Cancellations within 48 hours of arrival will be charged one night's stay. No-shows are charged the full reservation amount.",
  },
  {
    title: "Check-In & Check-Out",
    content:
      "Standard check-in is at 2:00 PM and check-out is at 12:00 PM. Early check-in and late check-out are subject to availability and may incur additional charges.",
  },
  {
    title: "Guest Conduct",
    content:
      "Guests are expected to respect the property and other guests. Moon Star reserves the right to remove any guest who engages in disruptive, unlawful, or disrespectful behavior without refund.",
  },
  {
    title: "Liability",
    content:
      "Moon Star Luxury Stay is not liable for loss, theft, or damage to personal belongings during your stay. Guests are responsible for any damage caused to hotel property.",
  },
  {
    title: "Modifications",
    content:
      "We reserve the right to update these terms at any time. Continued use of our services after changes constitutes acceptance of the revised terms.",
  },
  {
    title: "Contact",
    content:
      "For questions regarding these terms, contact us at reservation@moonstar.com or call +9779863318572.",
  },
];

export default function TermsOfService() {
  return (
    <main className="bg-[#0e0101] min-h-screen text-white px-6 md:px-16 lg:px-24 py-24">
      <div className="max-w-3xl mx-auto">
        <p className="text-[10px] uppercase tracking-[5px] text-[#d6aa55] font-bold mb-4">Legal</p>
        <h1 className="font-serif text-4xl md:text-5xl font-semibold mb-4">Terms of Service</h1>
        <p className="text-white/40 text-sm mb-12">Last updated: June 2025</p>

        <p className="text-white/60 leading-8 mb-12">
          By accessing our website or making a reservation, you agree to be bound by the following
          terms and conditions. Please read them carefully before using our services.
        </p>

        <div className="space-y-10">
          {sections.map((s, i) => (
            <div key={i} className="border-t border-white/8 pt-8">
              <h2 className="text-[#d6aa55] font-semibold tracking-wide mb-3">
                {i + 1}. {s.title}
              </h2>
              <p className="text-white/60 leading-8 text-sm">{s.content}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
