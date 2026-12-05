import { normalisePartner, validatePartner } from "@/lib/partner-validation";

const valid = {
  fullName: "Asha Rao",
  organisation: "Example Optics",
  role: "Programme manager",
  email: "asha@example.com",
  phone: "",
  enquiryType: "build-to-print",
  message: "We have an approved design we would like built in India.",
};

describe("partner validation", () => {
  it("accepts a complete enquiry", () => {
    expect(validatePartner(normalisePartner(valid))).toEqual({});
  });

  it.each(["fullName", "organisation", "email", "enquiryType", "message"] as const)("requires %s", (field) => {
    const errors = validatePartner(normalisePartner({ ...valid, [field]: "" }));
    expect(Object.keys(errors)).toEqual([field]);
  });

  it("rejects an invalid email", () => {
    expect(validatePartner(normalisePartner({ ...valid, email: "a@b" })).email).toBeTruthy();
  });

  it("treats phone as optional but checks it when given", () => {
    expect(validatePartner(normalisePartner({ ...valid, phone: "" })).phone).toBeUndefined();
    expect(validatePartner(normalisePartner({ ...valid, phone: "123" })).phone).toBeTruthy();
    expect(validatePartner(normalisePartner({ ...valid, phone: "+91 98765 43210" })).phone).toBeUndefined();
  });

  it("rejects a message under 20 characters", () => {
    expect(validatePartner(normalisePartner({ ...valid, message: "Too short" })).message).toBeTruthy();
  });

  it("trims and caps strings", () => {
    const p = normalisePartner({ ...valid, fullName: `  ${"a".repeat(200)}  `, message: "m".repeat(6000) });
    expect(p.fullName).toHaveLength(120);
    expect(p.message).toHaveLength(5000);
  });

  it("normalises an unknown enquiry type to empty", () => {
    expect(normalisePartner({ ...valid, enquiryType: "weapons" }).enquiryType).toBe("");
  });
});
