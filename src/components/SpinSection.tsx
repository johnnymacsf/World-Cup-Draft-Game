type SpinSectionProps = {
    currentNation: Nation | null
    isSpinning: boolean
    onSpin: () => void
}

type Nation = {
    name: string
    code: string
}

export default function SpinSection({
    currentNation,
    isSpinning,
    onSpin,
}: SpinSectionProps) {
    return (
        <div className="bg-green-900 rounded-xl p-4 flex flex-col items-center gap-4">
            <div className="text-4xl font-bold text-yellow-400 min-h-12 tracking-widest">
                {isSpinning ? currentNation?.code : currentNation?.name ?? "?"}
            </div>
            <button 
            onClick={onSpin}
            disabled={isSpinning || !!currentNation}
            className="bg-green-500 hover:bg-green-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold px-6 py-3 rounded-xl transition-colors"
            >
                {isSpinning ? "Spinning..." : "Spin"}
            </button>
        </div>
    )
}