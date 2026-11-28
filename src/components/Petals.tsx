/** A few slow-falling petals for the hero. Pure CSS; hidden for reduced-motion users. */
const PETALS = [
  { left: "8%", delay: "0s", dur: "15s", drift: "40px", scale: 1 },
  { left: "22%", delay: "4s", dur: "18s", drift: "-30px", scale: 0.8 },
  { left: "41%", delay: "8s", dur: "16s", drift: "50px", scale: 1.1 },
  { left: "58%", delay: "2s", dur: "19s", drift: "-45px", scale: 0.9 },
  { left: "74%", delay: "6s", dur: "17s", drift: "35px", scale: 1 },
  { left: "90%", delay: "10s", dur: "20s", drift: "-25px", scale: 0.75 },
];

export function Petals() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: p.left,
              "--delay": p.delay,
              "--dur": p.dur,
              "--drift": p.drift,
              scale: String(p.scale),
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
