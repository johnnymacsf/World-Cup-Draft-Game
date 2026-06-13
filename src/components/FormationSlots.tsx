import { FormationSlot } from "@/app/lib/types"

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

type FormationSlotsProps = {
  slots: FilledSlot[]
  selectedPlayer: Player | null
  onSlotClick: (index: number) => void
}

export default function FormationSlots({
  slots,
  selectedPlayer,
  onSlotClick
}: FormationSlotsProps) {
  const canFill = (filledSlot: FilledSlot) => {
    if (filledSlot.player) return false
    if (!selectedPlayer) return false
    return filledSlot.slot.accepts.some((pos: string) => selectedPlayer.positions.includes(pos))
  }

  return (
    <div className="bg-green-900 rounded-xl p-4 flex flex-col gap-2">
      <h2 className="text-sm font-medium text-green-300 uppercase tracking-wide mb-2">
        Your lineup
      </h2>
      {slots.map((s, i) => {
        const highlighted = canFill(s)
        const filled = !!s.player

        return (
          <div
            key={i}
            onClick={() => highlighted && onSlotClick(i)}
            className={`flex items-center gap-3 p-3 rounded-lg border transition-colors
              ${filled
                ? "border-green-600 bg-green-800 cursor-default"
                : highlighted
                ? "border-yellow-400 bg-yellow-900/30 cursor-pointer hover:bg-yellow-900/50"
                : selectedPlayer
                ? "border-green-700 bg-green-800/40 cursor-not-allowed"
                : "border-green-700 bg-green-800/40 cursor-default"
              }`}
          >
            <span className="text-xs font-bold w-10 text-green-400">{s.slot.label}</span>
            {filled ? (
              <div className="flex items-center justify-between w-full">
                <span className="text-sm font-medium">{s.player!.name}</span>
                <span className="text-xs text-green-400">{s.player!.rating}</span>
              </div>
            ) : (
              <span className={`text-sm ${highlighted ? "text-yellow-300" : "text-green-600"}`}>
                {highlighted ? "Click to place" : "Empty"}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}