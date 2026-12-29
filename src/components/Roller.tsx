import Link from "next/link";

// Palace-style slot-machine list: rows roll up one at a time (pure CSS).
export function Roller({ rows, label }: { rows: { text: string; meta: string; href: string; colour: string }[]; label: string }) {
  const n = rows.length;
  return (
    <div className="roller" style={{ "--n": n } as React.CSSProperties}>
      <span className="label roller-k">{label}</span>
      <div className="roller-win">
        <ul className="roller-track" style={{ animationDuration: `${n * 2.4}s` }}>
          {[...rows, rows[0]].map((r, i) => (
            <li key={i} aria-hidden={i === n}>
              <Link href={r.href} tabIndex={i === n ? -1 : undefined}>
                <i style={{ background: r.colour }} />
                <span className="roller-t">{r.text}</span>
                <span className="label-s">{r.meta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
