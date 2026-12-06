
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Sign in required." },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const scanId = searchParams.get("scan_id");

    let query = supabase
      .from("saved_reports")
      .select("id, scan_id, created_at")
      .eq("user_id", user.id);

    if (scanId) {
      query = query.eq("scan_id", scanId);
    }

    const { data, error } = await query.order("created_at", {
      ascending: false,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    if (scanId) {
      return NextResponse.json({
        saved: (data ?? []).length > 0,
        report: data?.[0] ?? null,
      });
    }

    return NextResponse.json({
      reports: data ?? [],
    });
  } catch (error) {
    console.error("GET /api/reports:", error);

    return NextResponse.json(
      { error: "Could not load saved reports." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Sign in required." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const scan_id = body?.scan_id;

    if (typeof scan_id !== "string" || !scan_id.trim()) {
      return NextResponse.json(
        { error: "Invalid report." },
        { status: 400 }
      );
    }

    const { data: scan, error: scanError } = await supabase
      .from("scans")
      .select("id")
      .eq("id", scan_id)
      .eq("user_id", user.id)
      .maybeSingle();

    if (scanError || !scan) {
      return NextResponse.json(
        { error: "Report not found." },
        { status: 404 }
      );
    }

    const { data, error } = await supabase
      .from("saved_reports")
      .upsert(
        {
          user_id: user.id,
          scan_id,
        },
        {
          onConflict: "user_id,scan_id",
        }
      )
      .select("id, scan_id, created_at")
      .single();

    if (error) {
      console.error("Save report error:", error);

      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({
      saved: true,
      report: data,
    });
  } catch (error) {
    console.error("POST /api/reports:", error);

    return NextResponse.json(
      { error: "Could not save report." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Sign in required." },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const scanId = searchParams.get("scan_id");

    if (!scanId) {
      return NextResponse.json(
        { error: "Missing report ID." },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from("saved_reports")
      .delete()
      .eq("user_id", user.id)
      .eq("scan_id", scanId);

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ saved: false });
  } catch (error) {
    console.error("DELETE /api/reports:", error);

    return NextResponse.json(
      { error: "Could not remove saved report." },
      { status: 500 }
    );
  }
}
