type Player = {
    id: number
    name: string
    nation: string
    nationCode: string
    positions: string[]
    rating: number
}

type PlayerListProps = {
    players: Player[]
    selectedPlayer: Player | null
    onPlayerClick: (player: Player) => void
    canPickPlayer: (player: Player) => boolean
}

export default function PlayerList({
  players,
  selectedPlayer,
  onPlayerClick,
  canPickPlayer
}: PlayerListProps) {
  if (players.length === 0) return null

  return (
    <div className="bg-green-900 rounded-xl p-4 flex flex-col gap-2 overflow-y-auto max-h-96">
      <h2 className="text-sm font-medium text-green-300 uppercase tracking-wide mb-2">
        {players[0].nation} squad
      </h2>
      {players.map(player => {
        const isSelected = selectedPlayer?.id === player.id
        const canPick = canPickPlayer(player)

        return (
          <div
            key={player.id}
            onClick={() => canPick && onPlayerClick(player)}
            className={`flex items-center justify-between p-3 rounded-lg border transition-colors
              ${isSelected
                ? "border-yellow-400 bg-yellow-900/30"
                : canPick
                ? "border-green-600 bg-green-800 cursor-pointer hover:bg-green-700"
                : "border-green-800 bg-green-900/40 opacity-40 cursor-not-allowed"
              }`}
          >
            <div className="flex flex-col">
              <span className="text-sm font-medium">{player.name}</span>
              <span className="text-xs text-green-400">{player.positions.join(", ")}</span>
            </div>
            <span className="text-sm font-bold text-green-300">{player.rating}</span>
          </div>
        )
      })}
    </div>
  )
}