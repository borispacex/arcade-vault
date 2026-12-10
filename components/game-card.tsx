"use client";

import Link from "next/link";
import type { Game } from "@/lib/data";

function tilt(event: React.MouseEvent<HTMLAnchorElement>) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const px = (event.clientX - rect.left) / rect.width - 0.5;
  const py = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.transform = `translateY(-6px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg)`;
}

// Also run on click: the page is only hidden on navigation, so the tilt would
// still be there on the way back.
function reset(event: React.MouseEvent<HTMLAnchorElement>) {
  event.currentTarget.style.transform = "";
}

function buttonClass(color: Game["color"]) {
  return color === "magenta" || color === "yellow" ? `btn ${color}` : "btn";
}

// The whole card is one link, so JUGAR is only styled as a button.
export function GameCard({ game }: { game: Game }) {
  return (
    <Link
      href={`/games/${game.id}`}
      className="card"
      onMouseMove={tilt}
      onMouseLeave={reset}
      onClick={reset}
    >
      <div className="cover">
        <div className={`cover-bg ${game.cover}`} />
        <div className="label">{game.cat}</div>
      </div>
      <div className="meta">
        <div className="title">{game.title}</div>
        <div className="desc">{game.short}</div>
        <div className="row">
          <div className="score-badge">
            <span>MEJOR PUNTUACIÓN</span>
            <b>{game.best.toLocaleString("es-ES")}</b>
          </div>
          <span className={buttonClass(game.color)}>JUGAR</span>
        </div>
      </div>
    </Link>
  );
}
