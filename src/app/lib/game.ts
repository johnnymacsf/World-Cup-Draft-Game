import { FilledSlot } from "./types";

const DEFENSE_POSITIONS = ["GK", "CB", "RB", "LB", "RWB", "LWB"]
const MIDFIELD_POSITIONS = ["CM", "AM", "DM"]
const ATTACK_POSITIONS = ["ST", "LM", "LW", "RW", "RF", "LF", "RM"]

const DEFENSE_WEIGHT = 0.35
const MIDFIELD_WEIGHT = 0.30
const ATTACK_WEIGHT = 0.35

export function average(ratings: number[]): number {
    if(ratings.length === 0) return 0
    return ratings.reduce((sum, r) => sum + r, 0) / ratings.length
}

export function calculateResult(slots: FilledSlot[]): { score: number; result: string; message: string } {
  const defenseRatings = slots
    .filter(s => DEFENSE_POSITIONS.includes(s.slot.label) && s.player)
    .map(s => s.player!.rating)

  const midfieldRatings = slots
    .filter(s => MIDFIELD_POSITIONS.includes(s.slot.label) && s.player)
    .map(s => s.player!.rating)

  const attackRatings = slots
    .filter(s => ATTACK_POSITIONS.includes(s.slot.label) && s.player)
    .map(s => s.player!.rating)

  const score = Math.round(
    average(defenseRatings) * DEFENSE_WEIGHT +
    average(midfieldRatings) * MIDFIELD_WEIGHT +
    average(attackRatings) * ATTACK_WEIGHT
  )

  let result: string
  let message: string

  switch (true) {
    case score >= 86:
      result = "🏆 World Cup Winners"
      message = "A squad forever remembered in the history of the beautiful game --- Champions of the World!"
      break
    case score >= 84:
      result = "🥈 Runners Up"
      message = "So close, and yet so far! One game away from eternal glory, a heartbreaking end for such a good team."
      break
    case score >= 82:
      result = "Semi-finalists"
      message = "A strong run for a quality squad, yet still not good enough."
      break
    case score >= 80:
      result = "Quarter Finalists"
      message = "A solid effort, nothing to be ashamed of."
      break
    case score >= 76:
      result = "Round of 16"
      message = "Disappointing to be eliminated early, at least you made it out of the group stage."
      break
    default:
      result = "Group Stage Exit"
      message = "A shocking performance or to be expected, depending on the squad. At least the players can start their vacations early."
  }

  return { score, result, message }
}