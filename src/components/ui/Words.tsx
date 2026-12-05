import { Fragment } from "react";

/**
 * Renders text so a line can break between words but never inside one
 * (keeps "ELECTRO-OPTIC" whole instead of breaking at its hyphen).
 */
export default function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          {i > 0 ? " " : null}
          <span className="whitespace-nowrap">{w}</span>
        </Fragment>
      ))}
    </>
  );
}
