import { Formation } from "./types"

export const formations: Formation[] = [
    {
        name: "4-3-3",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB"]},
            { label: "LB", accepts: ["LB","LWB"]},
            { label: "CM", accepts: ["DM", "CM", "AM"]},
            { label: "CM", accepts: ["DM", "CM", "AM"]},
            { label: "CM", accepts: ["DM", "CM", "AM"]},
            { label: "LW", accepts: ["LW","LM"]},
            { label: "RW", accepts: ["RM","RW"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "4-2-3-1",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB"]},
            { label: "LB", accepts: ["LB","LWB"]},
            { label: "CM", accepts: ["DM", "CM"]},
            { label: "CM", accepts: ["DM", "CM"]},
            { label: "AM", accepts: ["CM", "AM"]},
            { label: "LM", accepts: ["LW","LM"]},
            { label: "RM", accepts: ["RM","RW"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "4-4-2",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB"]},
            { label: "LB", accepts: ["LB","LWB"]},
            { label: "CM", accepts: ["DM", "CM", "AM"]},
            { label: "CM", accepts: ["DM", "CM", "AM"]},
            { label: "RM", accepts: ["RM","RW"]},
            { label: "LM", accepts: ["LW","LM"]},
            { label: "ST", accepts: ["ST"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "4-1-4-1",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB"]},
            { label: "LB", accepts: ["LB","LWB"]},
            { label: "DM", accepts: ["DM", "CM"]},
            { label: "CM", accepts: ["CM", "AM", "DM"]},
            { label: "CM", accepts: ["CM", "AM", "DM"]},
            { label: "LM", accepts: ["LW","LM"]},
            { label: "RM", accepts: ["RM","RW"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "4-1-2-1-2",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB"]},
            { label: "LB", accepts: ["LB","LWB"]},
            { label: "DM", accepts: ["DM", "CM"]},
            { label: "CM", accepts: ["CM", "DM"]},
            { label: "CM", accepts: ["CM", "DM"]},
            { label: "AM", accepts: ["CM","AM"]},
            { label: "ST", accepts: ["ST"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "4-4-1-1",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB"]},
            { label: "LB", accepts: ["LB","LWB"]},
            { label: "CM", accepts: ["DM", "CM"]},
            { label: "CM", accepts: ["DM", "CM"]},
            { label: "AM", accepts: ["CM", "AM"]},
            { label: "LM", accepts: ["LW","LM"]},
            { label: "RM", accepts: ["RM","RW"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "4-2-4",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB"]},
            { label: "LB", accepts: ["LB","LWB"]},
            { label: "CM", accepts: ["DM", "CM"]},
            { label: "CM", accepts: ["CM", "DM"]},
            { label: "LW", accepts: ["LW", "LM"]},
            { label: "RW", accepts: ["RW","RM"]},
            { label: "ST", accepts: ["ST"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },{
        name: "4-3-1-2",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB"]},
            { label: "LB", accepts: ["LB","LWB"]},
            { label: "CM", accepts: ["DM", "CM"]},
            { label: "CM", accepts: ["DM", "CM"]},
            { label: "CM", accepts: ["DM", "CM"]},
            { label: "AM", accepts: ["AM","CM"]},
            { label: "ST", accepts: ["ST"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "3-4-3",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB","RM"]},
            { label: "LB", accepts: ["LB","LWB", "LM"]},
            { label: "CM", accepts: ["CM", "AM", "DM"]},
            { label: "CM", accepts: ["CM", "AM", "DM"]},
            { label: "LW", accepts: ["LW","LM"]},
            { label: "RW", accepts: ["RM","RW"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "3-5-2",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB","RM"]},
            { label: "LB", accepts: ["LB","LWB", "LM"]},
            { label: "CM", accepts: ["CM", "AM", "DM"]},
            { label: "CM", accepts: ["CM", "AM", "DM"]},
            { label: "CM", accepts: ["CM","AM", "DM"]},
            { label: "ST", accepts: ["ST"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "3-4-2-1",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB","RM"]},
            { label: "LB", accepts: ["LB","LWB", "LM"]},
            { label: "CM", accepts: ["CM", "DM"]},
            { label: "CM", accepts: ["CM", "DM"]},
            { label: "LF", accepts: ["LW","LM", "ST", "AM"]},
            { label: "RF", accepts: ["RM","RW", "ST", "AM"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "3-4-1-2",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RB", accepts: ["RB", "RWB","RM"]},
            { label: "LB", accepts: ["LB","LWB", "LM"]},
            { label: "CM", accepts: ["CM", "DM"]},
            { label: "CM", accepts: ["CM", "DM"]},
            { label: "AM", accepts: ["AM","CM"]},
            { label: "ST", accepts: ["ST"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "5-3-2",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RWB", accepts: ["RB", "RWB"]},
            { label: "LWB", accepts: ["LB","LWB"]},
            { label: "CM", accepts: ["CM", "AM", "DM"]},
            { label: "CM", accepts: ["CM", "AM", "DM"]},
            { label: "CM", accepts: ["CM","AM", "DM"]},
            { label: "ST", accepts: ["ST"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
    {
        name: "5-4-1",
        slots: [
            { label: "GK", accepts: ["GK"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "CB", accepts: ["CB"]},
            { label: "RWB", accepts: ["RB", "RWB"]},
            { label: "LWB", accepts: ["LB","LWB"]},
            { label: "CM", accepts: ["CM", "AM", "DM"]},
            { label: "CM", accepts: ["CM", "AM", "DM"]},
            { label: "LM", accepts: ["LW","LM"]},
            { label: "RM", accepts: ["RM","RW"]},
            { label: "ST", accepts: ["ST"]},
        ]
    },
]