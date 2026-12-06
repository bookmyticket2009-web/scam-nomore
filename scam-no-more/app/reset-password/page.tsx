"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
export default function ResetPassword(){
 const [password,setPassword]=useState("");const [message,setMessage]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);const router=useRouter();
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError("");const {error}=await createClient().auth.updateUser({password});setBusy(false);if(error)setError(error.message);else{setMessage("Password updated successfully.");setTimeout(()=>{router.push("/dashboard");router.refresh();},1200);}}
 return <main className="grid-bg flex min-h-screen items-center justify-center px-5 py-12"><div className="panel w-full max-w-md p-8"><Link href="/" className="text-sm text-slate-400">← Scam No More</Link><h1 className="mt-8 font-display text-3xl font-semibold">Choose a new password</h1><form onSubmit={submit} className="mt-6 space-y-4"><input className="field" type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="New password (8+ characters)"/>{error&&<p className="text-sm text-rose-300">{error}</p>}{message&&<p className="text-sm text-mint">{message}</p>}<button disabled={busy} className="btn-primary w-full">{busy?"Updating…":"Update password"}</button></form></div></main>;
}
