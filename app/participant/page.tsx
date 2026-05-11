
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ParticipantPage() {
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const router = useRouter();

  function handleContinue() {
    if (!code || !email) return alert("Please enter participant code and email.");
    localStorage.setItem("haiParticipant", JSON.stringify({ code, email }));
    router.push("/analysis");
  }

  return (
    <div className="card max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-hibared">Participant Login</h1>
      <input className="w-full border rounded p-3" placeholder="Participant Code" value={code} onChange={e=>setCode(e.target.value)} />
      <input className="w-full border rounded p-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <button className="btn w-full" onClick={handleContinue}>Continue</button>
    </div>
  );
}
