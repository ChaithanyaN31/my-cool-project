import Navbar from "./Navbar.jsx";

export default function ContactQKAI() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#0b0f14] text-white px-4 pt-24 sm:pt-28 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto grid gap-8 lg:grid-cols-[1.1fr_1fr] items-start">
          {/* Left */}
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-400">
              Contact
            </p>

            <h1 className="text-2xl sm:text-3xl font-black leading-tight">
              Get in touch with the
              <span className="block bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                QK.AI team
              </span>
            </h1>

            <div className="rounded-2xl border border-neutral-800 bg-[#0b1120]/90 p-6 flex gap-4">
              <img
                src="/logo.png"
                alt="Chaithanya"
                className="w-20 h-20 rounded-full object-cover"
              />
              <div>
                <h2 className="font-bold text-lg">Chaithanya</h2>
                <p className="text-sm text-neutral-400">
                  Full-Stack Developer - QK.AI
                </p>
                <p className="text-sm mt-2">
                  Phone: <span className="text-cyan-300">+91 8904911340</span>
                </p>
                <p className="text-sm">
                  Email:{" "}
                  <a
                    href="mailto:30116_chaithanya@katalystindia.org"
                    className="text-cyan-300 underline"
                  >
                    30116_chaithanya@katalystindia.org
                  </a>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-[#0b1120]/90 p-6 flex gap-4">
              <img
                src="/logo.png"
                alt="Ashritha"
                className="w-20 h-20 rounded-full object-cover"
              />
              <div>
                <h2 className="font-bold text-lg">Ashritha</h2>
                <p className="text-sm text-neutral-400">QK.AI Team</p>
                <p className="text-sm mt-2">
                  Phone: <span className="text-cyan-300">+91 7676114410</span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-[#0b1120]/90 p-6 flex gap-4">
              <img
                src="/logo.png"
                alt="Deepashree"
                className="w-20 h-20 rounded-full object-cover"
              />
              <div>
                <h2 className="font-bold text-lg">Deepashree</h2>
                <p className="text-sm text-neutral-400">QK.AI Team</p>
                <p className="text-sm mt-2">
                  Phone: <span className="text-cyan-300">+91 7760354568</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="rounded-2xl border border-neutral-800 bg-[#111827]/90 p-6">
            <h3 className="font-bold text-lg mb-2">Quick Message</h3>
            <p className="text-sm text-neutral-300">
              Reach out anytime - replies within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
