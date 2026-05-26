import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DnsTrace — Walk DNS resolution chain & flag misconfigs",
  description: "Walk DNS resolution chain & flag misconfigs. Powered by MiMo v2.5 Pro.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
