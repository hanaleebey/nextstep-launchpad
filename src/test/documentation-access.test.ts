import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Project Documentation access", () => {
  it("is public at /documentation without an authenticated parent or shell", () => {
    const route = readFileSync("src/routes/documentation.tsx", "utf8");
    expect(route).toContain('createFileRoute("/documentation")');
    expect(route).not.toMatch(/beforeLoad|requireSupabaseAuth|NextStepShell|useRouteContext/);
    expect(existsSync("src/routes/_authenticated/documentation.tsx")).toBe(false);
  });
});