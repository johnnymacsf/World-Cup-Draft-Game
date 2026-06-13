# World Cup Draft
Create your own starting 11 to compete in the World Cup and see how you do!

## How to Play
1. Select a formation.
2. Spin to get a random World Cup squad.
3. Pick one player from that nation and fill a position in your team.
4. You are afforded one reroll, so make sure to use it well!
5. Fill in all 11 slots and see how well, or poorly, your team does at the World Cup!

## Tech Stack
- **TypeScript**
- **React** - UI components
- **Next.js** - frontend and API routes
- **PostgreSQL**
- **Python** - Using pandas and psycopg2 to seed player data from CSV
- **Prisma** - ORM and migrations
- **Tailwind CSS** - styling

## Features

- 14 formations to choose from
- 1248 players from all 48 2026 World Cup nations
- Smart position matching — players only fill compatible slots
- Duplicate prevention — same player can't be picked twice
- 1 reroll per game
- Weighted scoring system across defense, midfield, and attack
- Tournament result based on team score
