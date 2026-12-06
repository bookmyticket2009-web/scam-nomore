"use client";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function ForgotPassword(){
 const [email,setEmail]=useState("");const [message,setMessage]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError("");setMessage("");const {error}=await createClient().auth.resetPasswordForEmail(email,{redirectTo:`${location.origin}/auth/callback?next=/reset-password`});setBusy(false);if(error)setError(error.message);else setMessage("If an account exists for this email, a password reset link has been sent.");}
 return <main className="grid-bg flex min-h-screen items-center justify-center px-5 py-12"><div className="panel w-full max-w-md p-8"><Link href="/login" className="text-sm text-slate-400">← Back to login</Link><p className="mt-8 text-xs font-bold tracking-[.18em] text-mint">ACCOUNT RECOVERY</p><h1 className="mt-3 font-display text-3xl font-semibold">Reset your password</h1><p className="mt-2 text-sm text-slate-400">We’ll email you a secure reset link.</p><form onSubmit={submit} className="mt-6 space-y-4"><input className="field" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address"/>{error&&<p className="text-sm text-rose-300">{error}</p>}{message&&<p className="text-sm text-mint">{message}</p>}<button disabled={busy} className="btn-primary w-full">{busy?"Sending…":"Send reset link"}</button></form></div></main>;
}
