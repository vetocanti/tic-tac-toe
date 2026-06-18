"use client";
import { useState } from "react";
export type SquareValue = "X" | "O" | null;

type SquareProps = {
  valor: SquareValue;
};

export default function Square({ valor }: SquareProps) {
  const [value, setValue] = useState(null)
  function handleClick() {
  setValue('X');
  }
  return (
    <button
      className="h-12 w-12 border border-current text-2xl"
      onClick={handleClick}
    >
      {value}
    </button>
  );
}
