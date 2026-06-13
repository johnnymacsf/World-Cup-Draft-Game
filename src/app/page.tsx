"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formations } from "./lib/formations";

export default function Home() {
  const router = useRouter();
  const [selectedFormation, setSelectedFormation] = useState(formations[0].name);

  const handleStart = () => {
    router.push(`/game?formation=${selectedFormation}`)
  }

  return (
    <main className="min-h-screen bg-green-950 text-white flex flex-col items-center p-6">
      <h1 className="text-8xl font-bold text-center mt-8">World Cup Draft</h1>
      <div className="max-w-xl w-full flex flex-col gap-8">
        <div className="text-center">
          <p className="text-green-400 text-2xl mt-4">Build your ultimate 2026 World Cup Starting XI!</p>
        </div>
        <div className="bg-green-900 rounded-xl p-6 flex flex-col gap-3 items-center">
          <h2 className="font-semibold text-2xl underline">How To Play</h2>
          <ul className="flex flex-col gap-2 text-lg text-green-200">
            <li>First pick a formation and then click start.</li>
            <li>Spin to get a random nation and pick one player from that nation to fill a spot in your starting 11.</li>
            <li>You have 1 reroll, so use it wisely!</li>
            <li>Fill out your starting 11 and see how your team does in the World Cup!</li>
          </ul>
        </div>
      </div>
      
      <div className="flex flex-col gap-2">
        <label className="text-xl text-green-600 font-xl mt-4">Select your formation</label>
        <select 
          className="bg-green-900 border border-green-700 text-white rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-500 mt-0.5 hover:bg-yellow-400"
          value={selectedFormation}
          onChange={(e) => setSelectedFormation(e.target.value)}
        >
          {formations.map((f) => (
            <option key={f.name} value={f.name}>
              {f.name}
            </option>
          ))}
        </select>
      </div>

      <button onClick={handleStart} className="bg-green-600 hover:bg-yellow-400 text-white mt-5 font-bold px-4 py-4 rounded-xl text-lg transition-color">Start</button>
    </main>
  )
}