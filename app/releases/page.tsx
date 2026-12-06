import {
  Apple,
  Chrome,
  Download,
  Monitor,
  Smartphone,
  Terminal,
  ShieldCheck,
  Clock3,
  Package,
} from "lucide-react";

const platforms = [
  {
    name: "Windows",
    description: "Windows 10 and 11",
    formats: "Portable EXE · MSI installer",
    icon: Monitor,
    status: "Available",
    files: [
      { name: "Download EXE", href: "/downloads/windows/Scam-No-More.exe", available: true },
      { name: "Download MSI", href: "", available: false },
    ],
  },
  {
    name: "Android",
    description: "Android smartphones and tablets",
    formats: "APK",
    icon: Smartphone,
    status: "Signing required",
    files: [
      { name: "Download APK", href: "", available: false },
    ],
  },
  {
    name: "Linux",
    description: "Ubuntu and compatible distributions",
    formats: "AppImage · DEB",
    icon: Terminal,
    status: "Coming soon",
    files: [
      { name: "Download AppImage", href: "", available: false },
      { name: "Download DEB", href: "", available: false },
    ],
  },
  {
    name: "macOS",
    description: "Apple Mac computers",
    formats: "DMG",
    icon: Apple,
    status: "Coming soon",
    files: [
      { name: "Download DMG", href: "", available: false },
    ],
  },
  {
    name: "iOS",
    description: "iPhone and iPad",
    formats: "IPA",
    icon: Smartphone,
    status: "Coming soon",
    files: [
      { name: "Download IPA", href: "", available: false },
    ],
  },
  {
    name: "Chrome Extension",
    description: "Protect your browsing experience",
    formats: "ZIP package",
    icon: Chrome,
    status: "Coming soon",
    files: [
      { name: "Download Extension", href: "", available: false },
    ],
  },
];

export default function ReleasesPage() {
  return (
    <main className="min-h-screen bg-[#080d18] px-5 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/20">
            <ShieldCheck size={34} />
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-blue-400">
            Official Downloads
          </p>

          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
            Scam No More
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-400">
            One protection platform. Every device.
            Download Scam No More directly from our official website.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300">
            <Package size={15} />
            Latest version: 2.3.0
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            const available = platform.files.some(
              (file) => file.available && file.href
            );

            return (
              <section
                key={platform.name}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-blue-500/60"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                    <Icon size={27} />
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      available
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {platform.status}
                  </span>
                </div>

                <h2 className="text-xl font-bold">{platform.name}</h2>
                <p className="mt-2 text-sm text-slate-400">
                  {platform.description}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {platform.formats}
                </p>

                <div className="mt-6 space-y-3">
                  {platform.files.map((file) => (
                    <div key={file.name}>
                      {file.available && file.href ? (
                        <a
                          href={file.href}
                          download
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
                        >
                          <Download size={17} />
                          {file.name}
                        </a>
                      ) : (
                        <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-slate-500">
                          <Clock3 size={16} />
                          {file.name} — Not available yet
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 text-center">
          <h2 className="text-lg font-bold">Stay protected everywhere.</h2>
          <p className="mt-2 text-sm text-slate-400">
            Download only from the official Scam No More website.
            Always verify the installer before running it.
          </p>
        </div>

        <footer className="mt-12 text-center text-xs text-slate-600">
          © 2026 Scam No More · Think Before You Click.
        </footer>
      </div>
    </main>
  );
}
