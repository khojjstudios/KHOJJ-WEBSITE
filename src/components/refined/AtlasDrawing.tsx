import s from "./atlas.module.css";

/** Original abstract connections between practices, rather than geography. */
export function AtlasDrawing() {
  return (
    <svg className={s.drawing} viewBox="0 0 1440 900" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <g className={s.contours}>
        <path d="M730 -100C485 60 495 214 689 298S1058 360 1112 544 936 827 1044 1000" />
        <path d="M790 -100C545 60 555 195 737 271S1128 346 1173 539 999 829 1104 1000" />
        <path d="M850 -100C605 60 615 176 785 244S1198 332 1234 534 1062 831 1164 1000" />
        <path d="M910 -100C665 60 675 157 833 217S1268 318 1295 529 1125 833 1224 1000" />
        <path d="M970 -100C725 60 735 138 881 190S1338 304 1356 524 1188 835 1284 1000" />
        <path d="M1030 -100C785 60 795 119 929 163S1408 290 1417 519 1251 837 1344 1000" />
        <path d="M-110 710C90 550 284 670 383 798S574 974 744 858 801 606 644 557 469 373 603 313" />
        <path d="M-110 760C90 600 253 709 352 837S574 1024 775 894 851 578 659 520 522 361 633 330" />
        <path d="M-110 810C90 650 222 748 321 876S574 1074 806 930 901 550 674 483 575 349 663 347" />
      </g>
      <g className={s.routes}>
        <path pathLength="100" data-atlas-route="research" d="M1010 468C1004 359 770 371 727 215" />
        <path pathLength="100" data-atlas-route="originals" d="M1010 468C1147 504 1045 310 1101 324" />
        <path pathLength="100" data-atlas-route="gatherings" d="M1010 468C997 581 760 459 698 522" />
        <path pathLength="100" data-atlas-route="collective" d="M1010 468C1090 492 1019 552 1101 549" />
      </g>
      <g className={s.registration}>
        <path d="M1390 95v22m-11-11h22M38 789v22m-11-11h22M504 154v22m-11-11h22M1300 799v22m-11-11h22" />
        <circle cx="1010" cy="468" r="71" />
        <circle cx="1010" cy="468" r="86" strokeDasharray="2 8" />
      </g>
    </svg>
  );
}

export function AtlasPrelude({ showEye = true }: { showEye?: boolean }) {
  return (
    <div className={s.prelude}>
      <AtlasDrawing />
      <div className={s.preludeTitle}>
        <p className={s.preludeStatement}>A CUL<span className={s.culturalTail}>TURAL</span><br />STUDIO.</p>
        <span className={s.preludeTagline}>Always in search.</span>
      </div>
      <p className={s.preludeNote}>
        An independent practice rooted in India. We work across food, art, space,
        and storytelling to turn research into shared experiences.
      </p>
      <div className={s.preludeEye} data-intro-eye-target aria-hidden="true" style={{ visibility: showEye ? "visible" : "hidden" }} />
    </div>
  );
}
