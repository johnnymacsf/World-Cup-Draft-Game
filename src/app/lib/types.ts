export type FormationSlot = {
    label: string
    accepts: string[]
}

export type Formation = {
    name: string
    slots: FormationSlot[]
}

export type Player = {
  id: number
  name: string
  nation: string
  nationCode: string
  positions: string[]
  rating: number
}

export type FilledSlot = { 
    slot: FormationSlot
    player: Player | null
}