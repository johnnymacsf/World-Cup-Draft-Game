import pandas as pd
import psycopg2
from dotenv import load_dotenv
import os

load_dotenv()

df = pd.read_csv("scripts/WorldCupSheets.csv")

conn = psycopg2.connect(os.getenv("DATABASE_URL"))

cur = conn.cursor()

# Clear existing players
# cur.execute('DELETE FROM "Player"')
# conn.commit()

# Insert each player
for _, row in df.iterrows():
    positions = row['positions'].replace('AT', 'ST').split(',')
    cur.execute(
        """
        INSERT INTO "Player" (id, name, nation, "nationCode", positions, rating)
        VALUES (%s, %s, %s, %s, %s, %s)
        """,
        (
            int(row['id']),
            row['name'],
            row['nation'],
            row['nation_code'],
            positions,
            int(row['rating'])
        )
    )

conn.commit()
cur.close()
conn.close()
print(f"Successfully inserted {len(df)} players into the database")