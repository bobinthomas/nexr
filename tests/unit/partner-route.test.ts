import { POST } from "@/app/api/partner/route";

const valid = {
  fullName: "Asha Rao",
  organisation: "Example Optics",
  role: "Programme manager",
  email: "asha@example.com",
  phone: "",
  enquiryType: "technology-transfer",
  message: "We have an approved design we would like built in India.",
};

const req = (body: unknown) =>
  new Request("http://localhost/api/partner", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

const ENV = ["RESEND_API_KEY", "PARTNER_TO", "PARTNER_FROM", "TURNSTILE_SECRET_KEY"] as const;

beforeEach(() => {
  for (const k of ENV) delete process.env[k];
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("POST /api/partner", () => {
  it("pretends success for a filled honeypot without sending", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const res = await POST(req({ ...valid, website: "spam" }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("returns 422 with field errors for an invalid payload", async () => {
    const res = await POST(req({ ...valid, email: "nope" }));
    expect(res.status).toBe(422);
    expect((await res.json()).fields.email).toBeTruthy();
  });

  it("returns 403 when Turnstile is configured and the token is missing", async () => {
    process.env.TURNSTILE_SECRET_KEY = "secret";
    const res = await POST(req(valid));
    expect(res.status).toBe(403);
  });

  it("refuses honestly in production when email sending is not configured", async () => {
    vi.stubEnv("NODE_ENV", "production");
    const res = await POST(req(valid));
    expect(res.status).toBe(503);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.error).toMatch(/not set up/i);
    vi.unstubAllEnvs();
  });

  it("logs the enquiry when no email provider is configured", async () => {
    const res = await POST(req(valid));
    expect(res.status).toBe(200);
    expect(console.log).toHaveBeenCalledWith(expect.stringContaining("Asha Rao"));
  });

  it("returns 502 when Resend fails", async () => {
    process.env.RESEND_API_KEY = "key";
    process.env.PARTNER_TO = "enquiries@example.com";
    vi.stubGlobal("fetch", vi.fn(async () => new Response("boom", { status: 500 })));
    const res = await POST(req(valid));
    expect(res.status).toBe(502);
    expect((await res.json()).error).toMatch(/could not send/i);
  });

  it("sends through Resend with reply_to and a clear subject", async () => {
    process.env.RESEND_API_KEY = "key";
    process.env.PARTNER_TO = "enquiries@example.com";
    const fetchSpy = vi.fn(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchSpy);
    const res = await POST(req(valid));
    expect(res.status).toBe(200);
    const [url, init] = fetchSpy.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.resend.com/emails");
    const body = JSON.parse(String(init.body));
    expect(body.reply_to).toBe("asha@example.com");
    expect(body.to).toBe("enquiries@example.com");
    expect(body.subject).toBe("Partner enquiry: Technology Transfer & Indigenisation (Asha Rao)");
    expect(body.from).toBe("NEXR Website <onboarding@resend.dev>");
  });
});
