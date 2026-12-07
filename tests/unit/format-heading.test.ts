import { formatHeading } from "@/lib/format-heading";

describe("formatHeading", () => {
  it("converts all-caps headlines to clean title case while preserving acronyms", () => {
    expect(formatHeading("ADVANCED ELECTRO-OPTIC SYSTEMS")).toBe("Advanced Electro-Optic Systems");
    expect(formatHeading("WEAPON-MOUNTED EO")).toBe("Weapon-Mounted EO");
    expect(formatHeading("THE STRENGTH OF TWO. THE EXPERTISE OF ONE.")).toBe(
      "The Strength of Two. The Expertise of One."
    );
    expect(formatHeading("IF IT DOESN'T PASS, IT DOESN'T SHIP.")).toBe(
      "If It Doesn't Pass, It Doesn't Ship."
    );
    expect(formatHeading("ASSEMBLY, INTEGRATION & TESTING")).toBe("Assembly, Integration & Testing");
  });

  it("preserves already mixed-case strings and brand names", () => {
    expect(formatHeading("NEXR — At a Glance")).toBe("NEXR — At a Glance");
    expect(formatHeading("International Technology Access Meets Indian Industrial Execution.")).toBe(
      "International Technology Access Meets Indian Industrial Execution."
    );
  });
});
