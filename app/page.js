"use client";

import { useState } from "react";

export default function Home() {
  const [country, setCountry] = useState("");

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-4xl font-bold mb-6">
        Travel Companion
      </h1>

      <input
        type="text"
        placeholder="Enter a country"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        className="border p-3 rounded w-full max-w-md"
      />

      <p className="mt-4">
        Searching: {country}
      </p>
    </main>
  );
}
