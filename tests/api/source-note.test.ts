import { describe, expect, it } from "vitest";
import { sourceNote } from "../../api/_lib/http";

describe("sourceNote", () => {
  it("passes a clean first-touch note through", () => {
    expect(sourceNote({ headers: { "x-oss-source": "landing=/guides/x; ref=google.com" } })).toBe("landing=/guides/x; ref=google.com");
  });
  it("strips markup and caps the length", () => {
    const n = sourceNote({ headers: { "x-oss-source": `<script>alert(1)</script>${"a".repeat(400)}` } });
    expect(n).not.toMatch(/[<>()]/);
    expect(n.length).toBeLessThanOrEqual(180);
  });
  it("is empty when the header is missing", () => {
    expect(sourceNote({ headers: {} })).toBe("");
  });
});
