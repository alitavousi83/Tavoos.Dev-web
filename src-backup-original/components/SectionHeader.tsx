import type { ReactNode } from "react";
import { Spark } from "./icons";

type SectionHeaderProps = {
  index: string;
  kicker: string;
  title: ReactNode;
  note?: string;
};

export function SectionHeader({ index, kicker, title, note }: SectionHeaderProps) {
  return (
    <header className="section-head">
      <div className="section-head__main">
        <p className="section-head__meta">
          <span className="section-head__index">{index}</span>
          <span className="section-head__rule" aria-hidden="true" />
          <span className="section-head__kicker">{kicker}</span>
          <Spark className="section-head__spark" />
        </p>
        <h2 className="section-head__title">{title}</h2>
      </div>
      {note ? <p className="section-head__note">{note}</p> : null}
    </header>
  );
}
