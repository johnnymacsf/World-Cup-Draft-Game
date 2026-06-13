"use client"

import { Suspense, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import { formations } from "../lib/formations"
import { FormationSlot } from "../lib/types"
import { spinWheel } from "../lib/spin"
import FormationSlots from "@/components/FormationSlots"
import { Nation } from "../lib/nations"
import SpinSection from "@/components/SpinSection"
import PlayerList from "@/components/PlayerList"

type Player = {
  id: number
  name: string
  nation: string
  nationCode: string
  positions: string[]
  rating: number
}

type FilledSlot = {
  slot: FormationSlot
  player: Player | null
}

function GamePageContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const formationName = searchParams.get("formation") ?? "4-3-3";
    const formation = formations.find(f => f.name === formationName) ?? formations[0];

    const [slots, setSlots] = useState<FilledSlot[]>(
        formation.slots.map(slot => ({slot, player: null}))
    )
    const [currentNation, setCurrentNation] = useState<Nation | null>(null)
    const [nationPlayers, setNationPlayers] = useState<Player[]>([])
    const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null)
    const [pickedPlayerIds, setPickedPlayerIds] = useState<Set<number>>(new Set())
    const [rerollAvailable, setRerollAvailable] = useState(true)
    const [isSpinning, setIsSpinning] = useState(false)

    const spin = () => {
        setIsSpinning(true)
        setSelectedPlayer(null)
        setNationPlayers([])
        setCurrentNation(null)

        spinWheel(
        (nation) => setCurrentNation(nation),
        (nation) => {
            setIsSpinning(false)
            fetchPlayers(nation.name)
        }
        )
    }

    const handleReroll = () => {
        if (rerollAvailable) {
        setRerollAvailable(false)
        spin()
        } else {
        alert("You have already used your reroll!")
        }
    }

    const fetchPlayers = async (nation: string) => {
        const res = await fetch(`/api/players?nation=${encodeURIComponent(nation)}`)
        const data = await res.json()
        setNationPlayers(data)
    }

    const handlePlayerClick = (player: Player) => {
        setSelectedPlayer(player)
    }

    const handleSlotClick = (index: number) => {
        if (!selectedPlayer) return
        const s = slots[index]
        if (s.player) return
        if (!s.slot.accepts.some((pos: string) => selectedPlayer.positions.includes(pos))) return

        const newSlots = [...slots]
        newSlots[index] = { ...s, player: selectedPlayer }
        setSlots(newSlots)

        const newPicked = new Set(pickedPlayerIds)
        newPicked.add(selectedPlayer.id)
        setPickedPlayerIds(newPicked)

        setSelectedPlayer(null)
        setNationPlayers([])
        setCurrentNation(null)
    }

    const canPickPlayer = (player: Player) => {
        if (pickedPlayerIds.has(player.id)) return false
        return slots.some(
        s => s.player === null && s.slot.accepts.some((pos: string) => player.positions.includes(pos))
        )
    }

    const filledCount = slots.filter(s => s.player !== null).length
    const allFilled = filledCount === 11

    const handleFinish = () => {
        const team = slots.map(s => s.player)
        const params = new URLSearchParams({ formation: formationName, team: JSON.stringify(team) })
        router.push(`/result?${params.toString()}`)
    }

    return (
        <main className="min-h-screen bg-green-950 text-white p-6">
            <div className="max-w-5xl mx-auto flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-6xl font-bold">World Cup Draft</h1>
                    <div className="flex items-center gap-4">
                        <span className="text-yellow-400 text-xl">{rerollAvailable ? 1 : 0} reroll left</span>
                        <span className="text-green-400 text-xl">{formation.name} · {filledCount}/11 players</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                <FormationSlots
                    slots={slots}
                    selectedPlayer={selectedPlayer}
                    onSlotClick={handleSlotClick}
                />
                <div className="flex flex-col gap-4">
                    {allFilled ? (
                        <button
                            onClick={handleFinish}
                            className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 rounded-xl text-lg transition-colors"
                        >
                        See your tournament result →
                        </button>
                    ) : (
                        <>
                            <SpinSection
                                currentNation={currentNation}
                                isSpinning={isSpinning}
                                onSpin={spin}
                            />
                            {!isSpinning && currentNation && rerollAvailable && (
                            <button
                                onClick={handleReroll}
                                className="bg-yellow-600 hover:bg-yellow-400 text-white font-bold px-6 py-3 rounded-xl transition-colors"
                            >
                                Reroll
                            </button>
                            )}
                            <PlayerList
                            players={nationPlayers}
                            selectedPlayer={selectedPlayer}
                            onPlayerClick={handlePlayerClick}
                            canPickPlayer={canPickPlayer}
                            />
                        </>
                    )}
                    </div>
                </div>
            </div>
        </main>
    )
}

export default function GamePage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-green-950 text-white flex items-center justify-center text-xl">Loading...</div>}>
            <GamePageContent />
        </Suspense>
    )
}