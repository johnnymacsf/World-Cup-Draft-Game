"use client"

import { Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { calculateResult, average } from "../lib/game"
import { FilledSlot } from "../lib/types"
import { formations } from "../lib/formations"

function ResultPageContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const formationName = searchParams.get("formation") ?? "4-3-3"
    const teamParam = searchParams.get("team")
    const formation = formations.find(f => f.name === formationName) ?? formations[0]

    const players = teamParam ? JSON.parse(teamParam) : []

    const slots: FilledSlot[] = formation.slots.map((slot, i) => ({
        slot,
        player: players[i] ?? null,
    }));

    const { score, result, message } = calculateResult(slots);

    const averageRating = Math.round(average(players.map((p: {rating: number}) => p.rating)))

    return (
        <main className="min-h-screen bg-green-950 text-white flex flex-col items-center justify-center p-6">
            <div className="max-w-xl w-full flex flex-col gap-6">
                <div className="text-center">
                    <h1 className="text-6xl font-bold">{result}</h1>
                    <p className="text-2xl text-yellow-400 mt-2">{message}</p>
                    <p className="text-green-400 mt-2 text-2xl">Team score: {score} · Avg rating: {averageRating}</p>
                </div>

                <div className="bg-green-900 rounded-xl p-4 flex flex-col gap-2">
                    <h2 className="text-lg font-medium text-green-300 uppercase tracking-wide mb-2 text-center">Your squad</h2>
                    {slots.map((s, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-green-700 bg-green-800">
                            <span className="text-xs font-bold w-10 text-green-400">{s.slot.label}</span>
                            <div className="flex items-center justify-between w-full">
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium">{s.player?.name}</span>
                                    <span className="text-xs text-green-400">{s.player?.nation}</span>
                                </div>
                                <span className="text-sm font-bold text-green-300">{s.player?.rating}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={() => router.push("/")}
                        className="flex-1 bg-green-500 hover:bg-green-300 text-white font-bold py-4 rounded-xl text-lg transition-colors"
                    >
                        Home
                    </button>
                    <button
                        onClick={() => router.push(`/game?formation=${formationName}`)}
                        className="flex-1 bg-yellow-600 hover:bg-yellow-400 text-white font-bold py-4 rounded-xl text-lg transition-colors"
                    >
                        🔄 Try Again
                    </button>
                </div>
            </div>
        </main>
    )
}

export default function ResultPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-green-950 text-white flex items-center justify-center text-xl">Loading...</div>}>
            <ResultPageContent />
        </Suspense>
    )
}