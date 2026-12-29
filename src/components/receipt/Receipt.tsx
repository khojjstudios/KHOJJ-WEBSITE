import s from "./Receipt.module.css";

export type ReceiptLine = {
  label: string;
  value?: string;
  href?: string;
  /** a quieter sub-line under the item */
  note?: string;
};
export type ReceiptSection = { head?: string; lines: ReceiptLine[] };

type Props = {
  /** shop name at the top (painted in the signboard face) */
  title?: string;
  /** the line under the shop name */
  sub?: string;
  /** small key/value rows under the header: table, city, date */
  meta?: [string, string][];
  sections: ReceiptSection[];
  /** the total line */
  total?: [string, string];
  /** thank-you line at the foot */
  footer?: string;
  /** degrees */
  tilt?: number;
  /** print the barcode strip */
  barcode?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/** A thermal-paper bill: dotted leaders, a total, torn zig-zag edges. It prints itself in when it scrolls into view. */
export function Receipt({ title = "KHOJJ", sub, meta = [], sections, total, footer, tilt = 0, barcode = true, className = "", style }: Props) {
  return (
    <div className={`${s.wrap} ${className}`} data-reveal="" style={{ "--tilt": `${tilt}deg`, ...style } as React.CSSProperties}>
      <div className={s.paper}>
        <header className={s.head}>
          <span className={`eye-mask ${s.eye}`} aria-hidden />
          <p className={s.shop}>{title}</p>
          {sub && <p className={s.sub}>{sub}</p>}
        </header>
        {meta.length > 0 && (
          <dl className={s.meta}>
            {meta.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        )}
        {sections.map((sec, i) => (
          <section key={sec.head ?? i} className={s.sec}>
            {sec.head && <p className={s.secHead}><span>{sec.head}</span></p>}
            <ul className={s.lines}>
              {sec.lines.map((l, j) => {
                const row = (
                  <>
                    <span className={s.item}>{l.label}</span>
                    <span className={s.dots} aria-hidden />
                    {l.value && <span className={s.val}>{l.value}</span>}
                  </>
                );
                return (
                  <li key={`${j}-${l.href ?? l.label}`}>
                    {l.href ? <a href={l.href} target="_blank" rel="noreferrer" className={s.row}>{row}</a> : <span className={s.row}>{row}</span>}
                    {l.note && <span className={s.note}>{l.note}</span>}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        {total && (
          <p className={s.total}><span>{total[0]}</span><span>{total[1]}</span></p>
        )}
        {footer && <p className={s.foot}>{footer}</p>}
        {barcode && <span className={s.bars} aria-hidden />}
        <span className={`k-mask ${s.k}`} aria-hidden />
      </div>
    </div>
  );
}
