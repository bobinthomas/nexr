import Eyebrow from "./Eyebrow";
import Words from "./Words";

type Props = {
  eyebrow?: string;
  number?: string;
  title: string;
  as?: "h1" | "h2";
  intro?: string;
  className?: string;
  /** Inside a held (pinned) section: smaller, window-height-based sizes while held. */
  held?: boolean;
};

export default function SectionHeading({ eyebrow, number, title, as: Tag = "h2", intro, className = "", held = false }: Props) {
  return (
    <div className={`max-w-[60rem] ${className}`}>
      {eyebrow ? <Eyebrow number={number}>{eyebrow}</Eyebrow> : null}
      <Tag className={`${Tag === "h1" ? "type-h1" : "type-h2"} mt-5 text-nexr-text ${held ? "pin:type-h2-held pin:mt-3" : ""}`}>
        <Words text={title} />
      </Tag>
      {intro ? <p className={`type-body-lg mt-6 max-w-[44rem] text-nexr-text-2 ${held ? "pin:mt-3" : ""}`}>{intro}</p> : null}
    </div>
  );
}
