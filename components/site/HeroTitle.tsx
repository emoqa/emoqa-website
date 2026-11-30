import type { CSSProperties } from "react";
import { DISCIPLINE_COLOR, type Discipline } from "./Logo";

const order: Discipline[] = ["software", "ai", "hardware", "deployment"];

/**
 * The slogan assembles letter by letter in the logo colours, then settles into ink.
 * The last word carries a four-part underline that joins up as the hero scrolls.
 */
export default function HeroTitle({ text }: { text: string }) {
  const words = text.split(" ");
  const starts = words.map((_, w) => words.slice(0, w).join("").length);

  return (
    <h1 className="ht" aria-label={text}>
      {words.map((word, w) => (
        <span key={w} aria-hidden>
          <span className="ht-word">
            <span className="ht-mask">
              {Array.from(word).map((ch, c) => {
                const i = starts[w] + c;
                return <span key={c} className="ht-ch" data-after={c > 0 ? word[c - 1] : undefined} style={{ "--n": i, "--c": DISCIPLINE_COLOR[order[i % 4]] } as CSSProperties}>{ch}</span>;
              })}
            </span>
            {w === words.length - 1 && (
              <span className="ht-line">
                {order.map((d, k) => <i key={d} style={{ "--k": k, background: DISCIPLINE_COLOR[d] } as CSSProperties} />)}
              </span>
            )}
          </span>
          {w < words.length - 1 && " "}
        </span>
      ))}
    </h1>
  );
}
