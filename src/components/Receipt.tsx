// A thermal-paper restaurant bill. Each line is a link (press, credits, courses).
// It prints out line by line as you scroll (data-scrub drives --p; `k` sets how
// soon it finishes). Static or reduced motion: the whole bill is printed.
export type BillLine = { k: string; v: string; t?: string; href?: string };

export function Receipt({ head, lines, total, foot, tilt = -2.5, k = 1.7, slot = true, className = "", style }: {
  head?: React.ReactNode;
  lines: BillLine[];
  total?: [string, string];
  foot?: React.ReactNode;
  tilt?: number;
  k?: number;
  slot?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`receipt ${className}`} style={{ "--tilt": `${tilt}deg`, ...style } as React.CSSProperties}>
      {slot && <div className="rc-slot" aria-hidden />}
      <div className="rc-paper" data-scrub="" style={{ "--k": k } as React.CSSProperties}>
        {head}
        <ol className="rc-lines">
          {lines.map((l, i) => {
            const inner = (
              <>
                <span className="rc-row"><span>{String(i + 1).padStart(2, "0")}&nbsp;&nbsp;{l.k}</span><span className="rc-dots" aria-hidden /><span>{l.v}</span></span>
                {l.t && <span className="rc-t">{l.t}</span>}
              </>
            );
            return (
              <li key={l.k + l.v + i}>
                {l.href ? <a href={l.href} target="_blank" rel="noreferrer" data-cursor="read ↗">{inner}</a> : <div>{inner}</div>}
              </li>
            );
          })}
        </ol>
        {total && (
          <>
            <hr className="rc-rule double" />
            <p className="rc-row rc-big"><span>{total[0]}</span><span className="rc-dots" aria-hidden /><span>{total[1]}</span></p>
            <hr className="rc-rule double" />
          </>
        )}
        {foot}
      </div>
    </div>
  );
}
