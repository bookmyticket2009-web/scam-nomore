import Link from "next/link";
import AuthForm from "@/components/AuthForm";
export default function Page(){return <main className="grid-bg flex min-h-screen items-center justify-center px-5 py-12"><div className="w-full max-w-md"><Link href="/" className="mb-7 inline-flex items-center gap-2 text-sm text-slate-400">← Back to Scam No More</Link><AuthForm mode="signup"/></div></main>}
