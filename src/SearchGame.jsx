import { useRef, useState } from "react";

const numbers = Array.from({ length: 15 }, (_, i) => i + 1);

export default function SearchGame() {
  const dialog = useRef(null);
  const [target, setTarget] = useState(0);
  const [moves, setMoves] = useState([]);
  const low = 1 + Math.max(0, ...moves.filter(n => n < target));
  const high = Math.min(16, ...moves.filter(n => n > target)) - 1;
  const won = moves.includes(target);
  const finished = won || moves.length === 4;

  function start() {
    setMoves([]);
    setTarget(1 + Math.floor(Math.random() * numbers.length));
    if (!dialog.current.open) dialog.current.showModal();
  }

  return (
    <>
      <button className="button secondary" onClick={start} aria-haspopup="dialog">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M8 5h8q4 0 5 6l1 6q0 5-6 0H8q-6 5-6 0l1-6q1-6 5-6Z"/>
          <path d="M6 11h5m-2.5-2.5v5M15 12h2m0-3h2"/>
        </svg>
        Play a challenge
      </button>
      <dialog className="game" ref={dialog} aria-labelledby="game-title">
        <button className="dismiss" aria-label="Close challenge" onClick={() => dialog.current.close()}>×</button>
        <p className="eyebrow">Binary search</p>
        <h2 id="game-title">Find my number</h2>
        <p>One number from 1 to 15. Four guesses. Pick the middle of the remaining range to cut it in half.</p>
        <div className="tiles">
          {numbers.map(n => (
            <button key={n} disabled={finished || n < low || n > high}
              className={finished && n === target ? "answer" : ""}
              onClick={() => setMoves([...moves, n])}>{n}</button>
          ))}
        </div>
        <p role="status">
          {won ? `You found ${target} in ${moves.length} ${moves.length === 1 ? "guess" : "guesses"}!`
            : finished ? `It was ${target}. Try starting with 8.`
            : moves.length ? `${moves.at(-1)} is too ${moves.at(-1) < target ? "low" : "high"}. ${4 - moves.length} left.`
            : "Choose your first number."}
        </p>
        <button className="button primary" onClick={start}>{finished ? "Play again" : "Restart"}</button>
      </dialog>
    </>
  );
}
