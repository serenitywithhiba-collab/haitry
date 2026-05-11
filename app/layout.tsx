
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "HAI Clinical OS",
  description: "Laboratoire Hibalogique AI Platform"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 bg-white/90 backdrop-blur border-b z-10">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex gap-6">
            <Link href="/">Home</Link>
            <Link href="/participant">Participant</Link>
            <Link href="/admin">Admin</Link>
            <Link href="/sponsor">Sponsor</Link>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
