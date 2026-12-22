const art = {
  code: ["....X....X..X....", "...X....X....X...", "..X.....X.....X..", ".X.....X.......X.", "..X....X......X..", "...X..X......X...", "....X.X.....X...."],
  cursor: ["X.........", "XX........", "XOX.......", "XOOX......", "XOOOX.....", "XOOOOX....", "XOOOOOX...", "XOOOOOOX..", "XOOOOXXXX.", "XOXOOX....", "XX.XOOX...", "X...XX...."],
  heart: [".XXX.XXX.", "XOOOXOOOX", "XOOOOOOOX", "XOOOOOOOX", ".XOOOOOX.", "..XOOOX..", "...XOX...", "....X...."],
  database: [".XXXXXXXX.", "XOOOOOOOOX", "XXOOOOOOXX", "XOXXXXXXOX", "XOOOOOOOOX", "XXOOOOOOXX", "XOXXXXXXOX", "XOOOOOOOOX", "XXOOOOOOXX", ".XXXXXXXX."],
};

/** Chunky pixel objects drawn as stacked squares, so they read as 3D without a 3D library. */
export default function PixelArt({ name, flat = false, className }: { name: keyof typeof art; flat?: boolean; className?: string }) {
  const rows = art[name];
  const depth = 7;
  const cells = rows.flatMap((row, y) => [...row].flatMap((c, x) => (c === "." ? [] : [{ x: x * 10, y: y * 10, c }])));
  const outline = cells.map(({ x, y }) => `M${x} ${y}h10v10h-10z`).join("");
  return (
    <svg viewBox={`-2 -2 ${rows[0].length * 10 + depth * 2 + 4} ${rows.length * 10 + depth * 2 + 4}`} aria-hidden className={className}>
      {Array.from({ length: depth }, (_, i) => depth - i).map((d) => (
        <path key={d} d={outline} transform={`translate(${d * 2} ${d * 2})`} fill={d % 2 ? "#2b2d28" : "#1d1f1b"} />
      ))}
      {cells.map(({ x, y, c }) => (
        <rect key={`${x}-${y}`} x={x + 0.5} y={y + 0.5} width="9" height="9" rx="1" fill={c === "O" || flat ? "#c7ff3e" : "#3a3d35"} stroke="#10110f" strokeWidth="0.8" />
      ))}
    </svg>
  );
}
