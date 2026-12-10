"use client";

import Link from "next/link";
import { useState } from "react";
import { GAMES, seededScores } from "@/lib/data";
import { useSession } from "./session-provider";

const TOP = [" top1", " top2", " top3"];

const format = (score: number) => score.toLocaleString("es-ES");
const rankLabel = (rank: number) => String(rank).padStart(2, "0");

export function HallOfFame() {
  const { user } = useSession();
  const [game, setGame] = useState(GAMES[0]);
  const rows = seededScores(game.id.length * 23 + 7, 12);
  const [first, second, third] = rows;

  // Made-up personal best, same formula as the template.
  const yourRank = 8 + (game.id.length % 4);
  const yourScore = rows[5].score - 2400 || 9999;

  return (
    <div className="av-hall fade-in">
      <div className="hall-head">
        <h1>SALÓN DE LA FAMA</h1>
        <p className="pixel" style={{ fontSize: 10 }}>
          LOS NOMBRES QUE NUNCA SE BORRAN DE LA PANTALLA
        </p>
      </div>

      <div className="hall-tabs">
        {GAMES.map((item) => (
          <button
            key={item.id}
            className={"chip" + (game.id === item.id ? " active" : "")}
            aria-pressed={game.id === item.id}
            onClick={() => setGame(item)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="podium">
        <div className="podium-slot silver">
          <div className="rank-num">02</div>
          <div className="name">{second.name}</div>
          <div className="score">{format(second.score)}</div>
          <div className="date">{second.date}</div>
        </div>
        <div className="podium-slot gold">
          <div
            className="pixel"
            style={{ fontSize: 9, color: "var(--gold)", letterSpacing: "0.18em" }}
          >
            CAMPEÓN
          </div>
          <div className="rank-num" style={{ fontSize: 36, marginTop: 4 }}>
            01
          </div>
          <div className="name">{first.name}</div>
          <div className="score" style={{ fontSize: 20 }}>
            {format(first.score)}
          </div>
          <div className="date">{first.date}</div>
        </div>
        <div className="podium-slot bronze">
          <div className="rank-num">03</div>
          <div className="name">{third.name}</div>
          <div className="score">{format(third.score)}</div>
          <div className="date">{third.date}</div>
        </div>
      </div>

      <div className="hall-table">
        <div className="th">
          <div>RANGO</div>
          <div>JUGADOR</div>
          <div>PUNTUACIÓN</div>
          <div>FECHA</div>
        </div>
        {rows.map((row, i) => (
          <div
            key={row.name}
            className={`tr${TOP[i] ?? ""}`}
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="rk">#{rankLabel(row.rank)}</div>
            <div className="pl">{row.name}</div>
            <div className="sc">{format(row.score)}</div>
            <div className="dt">{row.date}</div>
          </div>
        ))}
        {user && (
          <>
            <div className="tr you-label">▸ TU MEJOR MARCA EN {game.title}</div>
            <div className="tr you" style={{ animationDelay: `${rows.length * 50 + 50}ms` }}>
              <div className="rk" style={{ color: "var(--yellow)" }}>
                #{rankLabel(yourRank)}
              </div>
              <div className="pl" style={{ color: "var(--yellow)" }}>
                {user.name}
              </div>
              <div
                className="sc"
                style={{ color: "var(--yellow)", textShadow: "0 0 6px rgba(245,255,0,0.5)" }}
              >
                {format(yourScore)}
              </div>
              <div className="dt">11/05/2026</div>
            </div>
          </>
        )}
      </div>

      <div style={{ textAlign: "center", marginTop: 32 }}>
        <Link href="/" className="btn lg">
          VOLVER A LA BIBLIOTECA
        </Link>
      </div>
    </div>
  );
}
