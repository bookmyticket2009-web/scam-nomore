"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [busy,setBusy]=useState(false); const [error,setError]=useState(""); const [notice,setNotice]=useState("");
 const router=useRouter(); const supabase=createClient();
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError("");setNotice("");
  const result=mode==="signup" ? await supabase.auth.signUp({email,password,options:{emailRedirectTo:`${location.origin}/auth/callback`}}) : await supabase.auth.signInWithPassword({email,password});
  setBusy(false);
  if(result.error){setError(result.error.message);return;}
  if(mode==="signup" && !result.data.session){setNotice("Account created. Check your email to confirm your address, then log in.");return;}
  router.push("/dashboard");router.refresh();
 }
 async function google(){
  setError("");setNotice("");setBusy(true);
  try {
   const {error}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:`${window.location.origin}/auth/callback`}});
   if(error){
    const message=error.message.toLowerCase();
    if(message.includes("unsupported provider")||message.includes("provider is not enabled")){
     setError("Google sign-in is not enabled in Supabase yet. Open Supabase → Authentication → Sign In / Providers → Google, enable it, add your Google OAuth Client ID and Client Secret, then save.");
    } else setError(error.message);
    setBusy(false);
   }
  }catch(e){setError(e instanceof Error?e.message:"Google sign-in could not start.");setBusy(false);}
 }
 return <div className="panel w-full max-w-md p-7 sm:p-8"><div className="mb-7"><p className="text-xs font-bold tracking-[.18em] text-mint">SCAM NO MORE ACCOUNT</p><h1 className="mt-3 font-display text-3xl font-semibold">{mode==="login"?"Welcome back":"Create your account"}</h1><p className="mt-2 text-sm text-slate-400">{mode==="login"?"Sign in to access your security dashboard.":"Start checking suspicious content with more clarity."}</p></div>
 <button type="button" onClick={google} disabled={busy} className="btn-ghost w-full">{busy?"Connecting…":"Continue with Google"}</button><div className="my-5 flex items-center gap-3 text-xs text-slate-600"><span className="h-px flex-1 bg-line"/><span>OR WITH EMAIL</span><span className="h-px flex-1 bg-line"/></div>
 <form onSubmit={submit} className="space-y-4"><label className="block text-sm text-slate-300">Email address<input className="field mt-2" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label className="block text-sm text-slate-300">Password<input className="field mt-2" type="password" minLength={8} autoComplete={mode==="login"?"current-password":"new-password"} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>{mode==="login"&&<div className="text-right"><Link className="text-xs text-mint" href="/forgot-password">Forgot password?</Link></div>}
 {error&&<p role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300">{error}</p>}{notice&&<p className="rounded-xl border border-mint/30 bg-mint/10 p-3 text-sm text-mint">{notice}</p>}
 <button disabled={busy} className="btn-primary w-full">{busy?"Please wait…":mode==="login"?"Log in":"Create account"}</button></form>
 <p className="mt-6 text-center text-sm text-slate-400">{mode==="login"?"New here? ":"Already have an account? "}<Link className="font-semibold text-mint" href={mode==="login"?"/signup":"/login"}>{mode==="login"?"Create an account":"Log in"}</Link></p>
 </div>;
}
