export const metadata = {
  title: "Privacy Policy | Moon Star Luxury Stay",
};

const sections = [
  {
    title: "Information We Collect",
    content:
      "We collect personal information you provide when making a reservation, contacting us, or using our services — including your name, email address, phone number, payment details, and stay preferences.",
  },
  {
    title: "How We Use Your Information",
    content:
      "Your information is used to process bookings, send confirmation emails, personalize your stay, respond to inquiries, and improve our services. We do not sell your personal data to third parties.",
  },
  {
    title: "Data Sharing",
    content:
      "We may share your data with trusted service providers (e.g., payment processors) solely to fulfill your reservation. All partners are bound by confidentiality agreements.",
  },
  {
    title: "Cookies",
    content:
      "Our website uses cookies to enhance your browsing experience and analyze traffic. You may disable cookies in your browser settings, though some features may be affected.",
  },
  {
    title: "Data Security",
    content:
      "We implement industry-standard security measures to protect your personal data against unauthorized access, alteration, or disclosure.",
  },
  {
    title: "Your Rights",
    content:
      "You have the right to access, correct, or request deletion of your personal data at any time. Contact us at reservation@moonstar.com for any data-related requests.",
  },
  {
    title: "Contact",
    content:
      "For privacy concerns, please reach us at reservation@moonstar.com or call +9779863318572.",
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="bg-[#0e0101] min-h-screen text-white px-6 md:px-16 lg:px-24 py-24">
      <div className="max-w-3xl mx-auto">
        <p className="text-[10px] uppercase tracking-[5px] text-[#d6aa55] font-bold mb-4">Legal</p>
        <h1 className="font-serif text-4xl md:text-5xl font-semibold mb-4">Privacy Policy</h1>
        <p className="text-white/40 text-sm mb-12">Last updated: June 2025</p>

        <p className="text-white/60 leading-8 mb-12">
          At Moon Star Luxury Stay, we value your privacy and are committed to protecting your
          personal information. This policy explains how we collect, use, and safeguard your data.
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
