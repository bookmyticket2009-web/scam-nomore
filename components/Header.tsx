
import Link from "next/link";
import { ShieldCheck, ScanLine, Download } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-ink/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-ink">
            <ShieldCheck size={23} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            SCAM <span className="text-mint">NO MORE</span>
          </span>
        </Link>

        <nav className="flex items-center gap-3 text-sm">
          <Link
            href="/#how"
            className="hidden text-slate-300 hover:text-white sm:block"
          >
            How it works
          </Link>

          <Link
            href="/releases"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-mint transition hover:bg-mint/10 hover:text-white"
          >
            <Download size={16} />
            Downloads
          </Link>

          {user ? (
            <>
              <Link
                href="/saved"
                className="hidden text-slate-300 hover:text-white sm:block"
              >
                Saved
              </Link>

              <Link
                href="/settings"
                className="hidden text-slate-300 hover:text-white sm:block"
              >
                Settings
              </Link>

              <Link
                href="/dashboard"
                className="btn-ghost flex items-center gap-2"
              >
                <ScanLine size={16} />
                Dashboard
              </Link>

              <form action="/auth/signout" method="post">
                <button className="px-3 py-2 text-slate-300 hover:text-white">
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="px-3 py-2 text-slate-300">
                Log in
              </Link>

              <Link href="/signup" className="btn-primary">
                Get started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
