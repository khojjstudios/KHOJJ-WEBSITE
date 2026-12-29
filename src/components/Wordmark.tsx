import { Eye } from "./Eye";

/** KHOJJ set in the display face, the O replaced by the following eye,
 *  the K overprinted by the brush k (which only fades in). */
export function Wordmark({ className = "", brush = true, follow = true }: { className?: string; brush?: boolean; follow?: boolean }) {
  return (
    <div className={`wordmark ${className}`} role="img" aria-label="KHOJJ">
      <span className="ltr k-over" style={{ "--i": 0 } as React.CSSProperties} aria-hidden>
        K{brush && <span className="brush-k" />}
      </span>
      <span className="ltr" style={{ "--i": 1 } as React.CSSProperties} aria-hidden>H</span>
      <Eye style={{ "--i": 2 } as React.CSSProperties} follow={follow} range={1.1} />
      <span className="ltr" style={{ "--i": 3 } as React.CSSProperties} aria-hidden>J</span>
      <span className="ltr" style={{ "--i": 4 } as React.CSSProperties} aria-hidden>J</span>
    </div>
  );
}
