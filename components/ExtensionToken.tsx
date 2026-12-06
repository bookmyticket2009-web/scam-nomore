"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function ExtensionToken(){
 const [message,setMessage]=useState("");
 async function copy(){const {data,error}=await createClient().auth.getSession();if(error||!data.session){setMessage("Please sign in again.");return;}await navigator.clipboard.writeText(data.session.access_token);setMessage("Access token copied. Paste it into the Chrome extension.");setTimeout(()=>setMessage(""),5000);}
 return <div className="mt-7 rounded-2xl border border-mint/20 bg-mint/[.04] p-5"><p className="text-sm font-semibold">Connect the Chrome extension</p><p className="mt-1 text-xs leading-5 text-slate-400">Copy your temporary session token, then paste it into the extension's account connection field. It expires when your session expires.</p><button onClick={copy} className="btn-ghost mt-3 text-sm">Copy extension access token</button>{message&&<p className="mt-2 text-xs text-mint">{message}</p>}</div>;
}
