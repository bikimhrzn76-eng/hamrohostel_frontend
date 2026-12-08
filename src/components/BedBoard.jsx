import "./BedBoard.css";
// o = occupied, r = reserved, v = vacant. Sample data for illustration only.
const FLOORS = [
  { level: 3, rooms: ["oov", "oo", "ooo", "orv", "oo", "ov"] },
  { level: 2, rooms: ["oooo", "oor", "oo", "ooov", "oo", "orr"] },
  { level: 1, rooms: ["oo", "oooo", "oov", "oo", "ooo", "vv"] },
];
const NAMES = { o: "Occupied", r: "Reserved", v: "Vacant" };

export function BedBoard() {
  const all = FLOORS.flatMap((f) => f.rooms).join("");
  const count = (c) => [...all].filter((x) => x === c).length;
  let n = 0;

  return (
    <figure className="board" aria-label="Sample occupancy board for a three-floor hostel">
      <figcaption className="board-head">
        <strong>Block A, sample hostel</strong>
        <span className="board-count">{count("o")} of {all.length} beds occupied</span>
      </figcaption>
      {FLOORS.map((floor) => (
        <div className="floor" key={floor.level}>
          <span className="floor-name">Floor {floor.level}</span>
          <div className="rooms">
            {floor.rooms.map((beds, i) => (
              <div className="room" key={i}>
                <span className="room-no">{floor.level}0{i + 1}</span>
                <div className="beds">
                  {[...beds].map((b, j) => (
                    <i key={j} className={`bed ${b}`} style={{ "--i": n++ }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <ul className="legend">
        {["o", "r", "v"].map((k) => (
          <li key={k}><i className={`bed ${k}`} style={{ animation: "none" }} />{NAMES[k]} {count(k)}</li>
        ))}
      </ul>
    </figure>
  );
}
