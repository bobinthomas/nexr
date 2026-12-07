const ACRONYMS = new Set(["NEXR", "neXr", "EO", "EO/IR", "IR", "AI", "OEM", "OEMs", "ESS", "ISO", "CNC", "PCB"]);
const MINOR = new Set(["of", "the", "a", "an", "and", "or", "for", "in", "on", "to", "with", "at", "by"]);

/**
 * Formats client all-caps headlines into clean title case while preserving
 * acronyms and leaving already mixed-case copy untouched.
 */
export function formatHeading(input: string): string {
  if (/[a-z]/.test(input)) return input;

  let sentenceStart = true;
  return input
    .split(/(\s+)/)
    .map((token) => {
      if (/^\s+$/.test(token)) return token;

      const formatted = token
        .split("-")
        .map((part, dashIdx) => {
          const match = part.match(/^([^A-Za-z0-9/']*)([A-Za-z0-9/']+)([^A-Za-z0-9/']*)$/);
          if (!match) return part;
          const [, lead, core, trail] = match;
          if (ACRONYMS.has(core)) return `${lead}${core}${trail}`;

          const lower = core.toLowerCase();
          const isStart = sentenceStart && dashIdx === 0;
          const word = !isStart && MINOR.has(lower) ? lower : lower.charAt(0).toUpperCase() + lower.slice(1);
          return `${lead}${word}${trail}`;
        })
        .join("-");

      sentenceStart = /[.!?]$/.test(token);
      return formatted;
    })
    .join("");
}
