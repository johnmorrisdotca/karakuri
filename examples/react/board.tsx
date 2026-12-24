import { useEffect, useRef } from "react";
import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

export function Board() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (box.current === null) return;
    const board = mountKarakuri(box.current, { game: "tube-sort", level: 1 });
    return () => board.destroy();
  }, []);
  return <div ref={box} style={{ maxWidth: 480 }} />;
}
