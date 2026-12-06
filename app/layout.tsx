import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Scam No More — Think Before You Click",
  description: "Understand suspicious messages, emails and links with explainable AI-powered scam detection."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
