import { describe, expect, it } from "vitest";
import { getEmailRedirectTo } from "./auth-redirect";

describe("getEmailRedirectTo", () => {
  it("uses the configured published app instead of a local sign-up origin", () => {
    expect(getEmailRedirectTo(
      "https://executive-coach-app.lovable.app",
      "http://localhost:3000",
    )).toBe("https://executive-coach-app.lovable.app");
  });

  it("returns local confirmations to the exact local port when no override is set", () => {
    expect(getEmailRedirectTo(undefined, "http://localhost:3000"))
      .toBe("http://localhost:3000");
  });

  it("returns published confirmations to the published origin when no override is set", () => {
    expect(getEmailRedirectTo("", "https://executive-coach-app.lovable.app"))
      .toBe("https://executive-coach-app.lovable.app");
  });

  it("normalizes a trailing slash in the configured app URL", () => {
    expect(getEmailRedirectTo("https://executive-coach-app.lovable.app/", "http://localhost:8080"))
      .toBe("https://executive-coach-app.lovable.app");
  });

  it("rejects an incomplete configured URL instead of generating a broken email link", () => {
    expect(() => getEmailRedirectTo("executive-coach-app.lovable.app", "http://localhost:3000"))
      .toThrow("VITE_PUBLIC_APP_URL must be a full URL");
  });
});
