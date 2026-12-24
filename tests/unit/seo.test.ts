import { organizationJsonLd, pageMetadata } from "@/lib/seo";

describe("pageMetadata", () => {
  it("builds title, canonical and noindex for an inner page", () => {
    const m = pageMetadata({ title: "Facility", description: "d", path: "/facility" });
    expect(m.title).toBe("Facility | NEXR Optronics");
    expect(m.alternates?.canonical).toBe("https://nexr-optronics.pages.dev/facility");
    expect(m.robots).toEqual({ index: false, follow: false });
  });

  it("uses the brand title on the home page", () => {
    expect(pageMetadata({ title: "Home", description: "d", path: "/" }).title).toBe(
      "NEXR Optronics | Advanced Electro-Optic Systems"
    );
  });

  it("points Open Graph at the shared image", () => {
    const og = pageMetadata({ title: "Facility", description: "d", path: "/facility" }).openGraph;
    expect(JSON.stringify(og)).toContain("/og-image.png");
  });
});

describe("organizationJsonLd", () => {
  it("names both parents", () => {
    const ld = organizationJsonLd();
    expect(ld["@type"]).toBe("Organization");
    const parents = JSON.stringify(ld.parentOrganization);
    expect(parents).toContain("NetrX Systems");
    expect(parents).toContain("Rayonix");
  });
});
