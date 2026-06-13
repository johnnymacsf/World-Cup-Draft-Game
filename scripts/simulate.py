import psycopg2
import random
from dotenv import load_dotenv
import os

load_dotenv()

conn = psycopg2.connect(os.getenv("DATABASE_URL"))
cur = conn.cursor()

cur.execute('SELECT id, name, nation, positions, rating FROM "Player"')
players = cur.fetchall()
cur.close()
conn.close()

DEFENSE = ["GK", "CB", "RB", "LB", "RWB", "LWB"]
MIDFIELD = ["CM", "DM", "AM"]
ATTACK = ["ST", "RM", "RW", "LM", "LW", "RF", "LF"]

DEFENSE_WEIGHT = 0.35
MIDFIELD_WEIGHT = 0.30
ATTACK_WEIGHT = 0.35

formation_slots = [
    {"label": "GK",  "accepts": ["GK"]},
    {"label": "CB",  "accepts": ["CB"]},
    {"label": "CB",  "accepts": ["CB"]},
    {"label": "RB",  "accepts": ["RB", "RWB"]},
    {"label": "LB",  "accepts": ["LB", "LWB"]},
    {"label": "CM",  "accepts": ["CM", "DM", "AM"]},
    {"label": "CM",  "accepts": ["CM", "DM", "AM"]},
    {"label": "CM",  "accepts": ["CM", "DM", "AM"]},
    {"label": "RW",  "accepts": ["RW", "RM"]},
    {"label": "ST",  "accepts": ["ST"]},
    {"label": "LW",  "accepts": ["LW", "LM"]},
]

def average(ratings):
    if not ratings:
        return 0
    return sum(ratings) / len(ratings)

def calculate_score(filled_slots):
    defense = [s["rating"] for s in filled_slots if s["label"] in DEFENSE]
    midfield = [s["rating"] for s in filled_slots if s["label"] in MIDFIELD]
    attack = [s["rating"] for s in filled_slots if s["label"] in ATTACK]
    return round(
        average(defense) * DEFENSE_WEIGHT +
        average(midfield) * MIDFIELD_WEIGHT +
        average(attack) * ATTACK_WEIGHT
    )

def get_result(score):
    if score >= 86: return "World Cup Winners"
    if score >= 84: return "Runners Up"
    if score >= 82: return "Semi Finals"
    if score >= 80: return "Quarter Finals"
    if score >= 76: return "Round of 16"
    return "Group Stage Exit"

def simulate_game():
    picked_ids = set()
    filled_slots = []

    for slot in formation_slots:
        eligible = [
            p for p in players
            if p[0] not in picked_ids
            and any(pos in slot["accepts"] for pos in p[3])
        ]
        if not eligible:
            continue
        chosen = random.choice(eligible)
        picked_ids.add(chosen[0])
        filled_slots.append({"label": slot["label"], "rating": chosen[4]})

    return calculate_score(filled_slots)

def simulate_best_game():
    picked_ids = set()
    filled_slots = []

    for slot in formation_slots:
        eligible = [
            p for p in players
            if p[0] not in picked_ids
            and any(pos in slot["accepts"] for pos in p[3])
        ]
        if not eligible:
            continue
        chosen = max(eligible, key=lambda p: p[4])
        picked_ids.add(chosen[0])
        filled_slots.append({"label": slot["label"], "rating": chosen[4]})

    return calculate_score(filled_slots)

print(f"Best possible score: {simulate_best_game()}")

NUM_SIMULATIONS = 1000
results = {}
scores = []

for _ in range(NUM_SIMULATIONS):
    score = simulate_game()
    scores.append(score)
    result = get_result(score)
    results[result] = results.get(result, 0) + 1

print(f"\nRandom simulation results over {NUM_SIMULATIONS} games:\n")
for result, count in sorted(results.items(), key=lambda x: -x[1]):
    pct = (count / NUM_SIMULATIONS) * 100
    print(f"{result:<25} {count:>5} ({pct:.1f}%)")

print(f"\nAverage score: {round(sum(scores) / len(scores))}")
print(f"Min score: {min(scores)}")
print(f"Max score: {max(scores)}")

best_results = {}
best_scores = []

for _ in range(NUM_SIMULATIONS):
    score = simulate_best_game()
    best_scores.append(score)
    result = get_result(score)
    best_results[result] = best_results.get(result, 0) + 1

print(f"\nBest player simulation results over {NUM_SIMULATIONS} games:\n")
for result, count in sorted(best_results.items(), key=lambda x: -x[1]):
    pct = (count / NUM_SIMULATIONS) * 100
    print(f"{result:<25} {count:>5} ({pct:.1f}%)")

print(f"\nAverage score: {round(sum(best_scores) / len(best_scores))}")
print(f"Min score: {min(best_scores)}")
print(f"Max score: {max(best_scores)}")