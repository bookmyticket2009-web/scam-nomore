
import { redirect } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import { createClient } from "@/lib/supabase/server";
import { Bookmark, ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function SavedPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Fetch the user's saved report records.
  const {
    data: savedReports,
    error: savedError,
  } = await supabase
    .from("saved_reports")
    .select("id, scan_id, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (savedError) {
    console.error("Saved reports query failed:", savedError);
  }

  const saved = savedReports ?? [];
  let reports: any[] = [];
  let scanError = null;

  // Fetch the actual scan information separately.
  if (saved.length > 0) {
    const scanIds = saved.map((item) => item.scan_id);

    const {
      data: scans,
      error,
    } = await supabase
      .from("scans")
      .select(
        "id, risk_score, risk_level, verdict, created_at, input_text"
      )
      .eq("user_id", user.id)
      .in("id", scanIds);

    scanError = error;

    if (error) {
      console.error("Saved report scan query failed:", error);
    } else {
      const scanMap = new Map(
        (scans ?? []).map((scan) => [scan.id, scan])
      );

      reports = saved
        .map((item) => ({
          ...item,
          scan: scanMap.get(item.scan_id),
        }))
        .filter((item) => item.scan);
    }
  }

  return (
    <>
      <Header />

      <main className="mx-auto max-w-7xl px-5 py-10">
        <p className="text-xs font-bold tracking-[.18em] text-mint">
          YOUR LIBRARY
        </p>

        <h1 className="mt-2 font-display text-3xl font-semibold">
          Saved reports
        </h1>

        <p className="mb-7 mt-2 text-sm text-slate-400">
          Important findings you've bookmarked.
        </p>

        <section className="panel p-5 sm:p-7">
          {savedError || scanError ? (
            <div className="py-12 text-center">
              <h2 className="font-display text-xl font-semibold">
                Unable to load saved reports
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                There was a database error while loading your reports.
                Please try again later.
              </p>
            </div>
          ) : reports.length > 0 ? (
            <div className="divide-y divide-line">
              {reports.map((item) => {
                const scan = item.scan;

                return (
                  <article
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-4 py-4"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold">
                        {scan.verdict || "Scan report"}
                      </p>

                      <p className="mt-1 max-w-2xl truncate text-sm text-slate-400">
                        {scan.input_text || "No input details available"}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Saved{" "}
                        {new Date(item.created_at).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`text-sm font-semibold ${
                          scan.risk_level === "High"
                            ? "risk-high"
                            : scan.risk_level === "Medium"
                              ? "risk-medium"
                              : "risk-low"
                        }`}
                      >
                        {scan.risk_level} · {scan.risk_score}/100
                      </span>

                      <Link
                        href="/dashboard"
                        className="btn-ghost flex items-center gap-2 text-xs"
                      >
                        Open dashboard
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="py-14 text-center">
              <Bookmark
                className="mx-auto text-mint"
                size={28}
              />

              <h2 className="mt-4 font-display text-xl font-semibold">
                No saved reports yet
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Save an analysis from its result panel and it will appear here.
              </p>

              <Link
                href="/dashboard"
                className="btn-primary mt-5 inline-block"
              >
                Go to scanner
              </Link>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
