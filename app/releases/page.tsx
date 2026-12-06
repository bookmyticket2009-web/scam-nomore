
import {
  Chrome,
  Download,
  Monitor,
  Package,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";

const releases = [
  {
    id: "windows",
    name: "Windows",
    description: "Run Scam No More on your Windows computer.",
    version: "2.3.0",
    format: "EXE",
    href: "/downloads/windows/Scam-No-More.exe",
    available: true,
    icon: Monitor,
  },
  {
    id: "android",
    name: "Android",
    description: "Install Scam No More on your Android smartphone or tablet.",
    version: "2.3.0",
    format: "APK",
    href: "/downloads/android/Scam-No-More.apk",
    available: true,
    icon: Smartphone,
  },
  {
    id: "linux",
    name: "Linux",
    description: "Linux desktop packages for supported x86-64 distributions.",
    version: "2.3.0",
    format: "AppImage / DEB",
    href: "",
    available: true,
    icon: Terminal,
    downloads: [
      {
        name: "Download AppImage",
        format: "AppImage",
        href: "/downloads/linux/appimage/Scam%20No%20More_2.3.0_amd64.AppImage",
      },
      {
        name: "Download DEB",
        format: "DEB",
        href: "/downloads/linux/deb/Scam%20No%20More_2.3.0_amd64.deb",
      },
    ],
  },
  {
    id: "chrome",
    name: "Chrome Extension",
    description: "Check suspicious webpage text and content while browsing.",
    version: "2.3.0",
    format: "ZIP",
    href: "/downloads/chrome/Scam-No-More-Chrome-Extension.zip",
    available: true,
    icon: Chrome,
  },
];

export default function ReleasesPage() {
  return (
    <main className="min-h-screen bg-[#080b12] px-5 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
            <ShieldCheck size={16} />
            Official Scam No More Downloads
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Download <span className="text-emerald-400">Scam No More</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Stay protected against phishing, fraudulent websites, suspicious
            messages and digital scams across your devices.
          </p>

          <p className="mt-5 text-sm text-gray-500">
            Think Before You Click. Scam No More.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Available releases</h2>
            <p className="mt-1 text-sm text-gray-400">
              Choose your platform and download the application.
            </p>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
            Latest version:{" "}
            <span className="font-semibold text-white">2.3.0</span>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {releases.map((release) => {
            const Icon = release.icon;

            return (
              <article
                key={release.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-[#101622] p-6 transition duration-200 hover:border-emerald-500/40 hover:bg-[#131c2a]"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <Icon size={25} className="text-emerald-400" />
                  </div>

                  {release.available ? (
                    <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                      Available
                    </span>
                  ) : (
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-gray-400">
                      Coming soon
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-semibold">{release.name}</h3>

                <p className="mt-2 min-h-[48px] text-sm leading-6 text-gray-400">
                  {release.description}
                </p>

                <div className="my-6 space-y-3 border-y border-white/10 py-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Version</span>
                    <span className="text-gray-200">{release.version}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Format</span>
                    <span className="text-gray-200">{release.format}</span>
                  </div>
                </div>

                {release.available && "downloads" in release && release.downloads ? (
                  <div className="mt-auto space-y-3">
                    {release.downloads.map((download) => (
                      <a
                        key={download.format}
                        href={download.href}
                        download
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-black transition hover:bg-emerald-400"
                      >
                        <Download size={18} />
                        {download.name}
                      </a>
                    ))}
                  </div>
                ) : release.available && release.href ? (
                  <a
                    href={release.href}
                    download
                    className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-black transition hover:bg-emerald-400"
                  >
                    <Download size={18} />
                    Download for {release.name}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="mt-auto flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-medium text-gray-500"
                  >
                    <Package size={17} />
                    Not available yet
                  </button>
                )}
              </article>
            );
          })}
        </div>

        <section className="mt-12 rounded-2xl border border-white/10 bg-[#101622] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-emerald-500/10 p-3">
              <Package className="text-emerald-400" size={24} />
            </div>

            <div>
              <h2 className="text-lg font-semibold">Release information</h2>
              <p className="mt-2 text-sm leading-6 text-gray-400">
                Scam No More version 2.3.0 includes Windows, Android and Linux
                application packages, along with the Chrome browser extension.
                All published downloads are available directly from this page.
              </p>
              <p className="mt-3 text-xs text-gray-500">
                Only download Scam No More from our official website.
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Scam No More. Think Before You Click.
        </footer>
      </div>
    </main>
  );
}
