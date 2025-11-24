"use client";
import { useState } from "react";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  async function submit() {
    setStatus("loading");
    const res = await fetch("/api/subscribe", {
      method: "POST",
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    if (res.ok) setStatus("success");
    else setStatus(data.error || "Failed");
  }

  return (
    <div className="flex flex-col items-center text-center max-w-xl w-full px-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 font-(family-name:--font-rubik-vinyl)">
        PostCanvas
      </h1>
      <p className="text-gray-500 mb-8">
        Create beautiful social media posts in seconds.
      </p>

      <div className="flex w-full gap-2 mt-4">
        <input
          className="flex-1 px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-black/20"
          placeholder="Enter your email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          onClick={submit}
          className="px-6 py-3 rounded-xl bg-black text-white hover:bg-gray-800 transition"
        >
          Join
        </button>
      </div>

      {status === "loading" && <p className="mt-3 text-gray-600 animate-pulse">Submitting…</p>}
      {status === "success" && <p className="mt-3 text-green-600">You're in! 🎉</p>}
      {status && status !== "success" && status !== "loading" && (
        <p className="mt-3 text-red-500">{status}</p>
      )}

      <div className="w-full mt-8 rounded-xl overflow-hidden">
        <video
          className="w-full h-auto"
          autoPlay
          muted
          controls
        >
          <source src="/demo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
}
