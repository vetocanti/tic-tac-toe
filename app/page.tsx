"use client";

import { useState } from "react";
import Square, { type SquareValue } from "./components/square";
export default function Board() {
  let status;

  const [xIsNext, setXIsNext] = useState(true);
  const [squares, setSquares] = useState<SquareValue[]>(Array(9).fill(null));
  const winner = calculateWinner(squares);
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }
  function calculateWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }
    return null;
  }

  function handleClick(i: number) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  return (
    <main>
      <div> {status}</div>
      <div className="flex">
        <Square
          valor={squares[0]}
          onSquareClick={() => handleClick(0)}
        ></Square>
        <Square
          valor={squares[1]}
          onSquareClick={() => handleClick(1)}
        ></Square>
        <Square
          valor={squares[2]}
          onSquareClick={() => handleClick(2)}
        ></Square>
      </div>
      <div className="flex">
        <Square
          valor={squares[3]}
          onSquareClick={() => handleClick(3)}
        ></Square>
        <Square
          valor={squares[4]}
          onSquareClick={() => handleClick(4)}
        ></Square>
        <Square
          valor={squares[5]}
          onSquareClick={() => handleClick(5)}
        ></Square>
      </div>
      <div className="flex">
        <Square
          valor={squares[6]}
          onSquareClick={() => handleClick(6)}
        ></Square>
        <Square
          valor={squares[7]}
          onSquareClick={() => handleClick(7)}
        ></Square>
        <Square
          valor={squares[8]}
          onSquareClick={() => handleClick(8)}
        ></Square>
      </div>
    </main>
  );
}
