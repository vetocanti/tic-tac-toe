import Square from "./components/square";

export default function Board() {
  return (
    <main>
      <div className="flex">
        <Square></Square>
        <Square ></Square>
        <Square ></Square>
      </div>
      <div className="flex">
        <Square ></Square>
        <Square ></Square>
        <Square ></Square>
      </div>
      <div className="flex">
        <Square ></Square>
        <Square ></Square>
        <Square ></Square>
      </div>
    </main>
  );
}
