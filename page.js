
"use client";

import { useState } from "react";

export default function Home() {
  const [players, setPlayers] = useState([
    { name: "Player 1", score: 0 },
    { name: "Player 2", score: 0 }
  ]);

  function addPoints(index, amount) {
    const updated = [...players];
    updated[index].score += Number(amount || 0);
    setPlayers(updated);
  }

  return (
    <main className="app-shell">
      <div className="bg-layer" />

      <div className="glass-card title-card">
        <h1>Rummy 500</h1>
        <p>Next.js + Vercel Test App</p>
      </div>

      <div className="players-grid">
        {players.map((player, index) => (
          <div className="glass-card player-card" key={index}>
            <h2>{player.name}</h2>
            <div className="score">{player.score}</div>

            <div className="button-row">
              <button onClick={() => addPoints(index, 5)}>+5</button>
              <button onClick={() => addPoints(index, 10)}>+10</button>
              <button onClick={() => addPoints(index, 25)}>+25</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
