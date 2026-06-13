import { NextRequest, NextResponse } from "next/server"
import { Pool } from "pg"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
})

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const nation = searchParams.get("nation")

  if (!nation) {
    return NextResponse.json({ error: "Nation is required" }, { status: 400 })
  }

  const result = await pool.query(
    `SELECT * FROM "Player" WHERE nation = $1 ORDER BY rating DESC`,
    [nation]
  )

  return NextResponse.json(result.rows)
}