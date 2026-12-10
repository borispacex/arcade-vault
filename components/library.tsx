"use client";

import { useState } from "react";
import { CATS, GAMES } from "@/lib/data";
import { GameCard } from "./game-card";

export function Library() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATS)[number]>("TODOS");

  const filtered = GAMES.filter(
    (game) =>
      (category === "TODOS" || game.cat === category) &&
      game.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <div className="av-filters">
        <div className="av-search">
          <span className="ico">⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar un juego por nombre…"
            aria-label="Buscar un juego por nombre"
          />
        </div>
        <div className="av-chips">
          {CATS.map((cat) => (
            <button
              key={cat}
              className={"chip" + (category === cat ? " active" : "")}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="av-grid">
        {filtered.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
        {filtered.length === 0 && (
          <div
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              padding: 80,
              color: "var(--ink-faint)",
            }}
          >
            <div
              className="pixel"
              style={{ fontSize: 14, color: "var(--magenta)", marginBottom: 12 }}
            >
              NO HAY RESULTADOS
            </div>
            <div>Intenta otra búsqueda o categoría.</div>
          </div>
        )}
      </div>
    </>
  );
}
