"use client";

export type SquareValue = "X" | "O" | null;

type SquareProps = {
  valor: SquareValue;
  onSquareClick: () => void;
};

export default function Square({ valor, onSquareClick }: SquareProps) {
  return (
    <button
      className="h-12 w-12 border border-current text-2xl"
      onClick={onSquareClick}
    >
      {valor}
    </button>
  );
}
