
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="card text-center">
        <h1 className="text-4xl font-black text-hibared">HAI Clinical OS</h1>
        <p className="mt-4 text-gray-600">
          AI-powered clinical imaging platform for skin and hair analysis.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link href="/participant" className="btn">Participant Portal</Link>
          <Link href="/admin" className="btn">Admin Portal</Link>
          <Link href="/sponsor" className="btn">Sponsor Portal</Link>
        </div>
      </section>
    </div>
  );
}
