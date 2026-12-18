import { describe, expect, it } from "vitest";
import { directAnswer } from "../../api/chat";
import { siteAnswer } from "../../api/_lib/chat/answer";

describe("Sid small talk and intents", () => {
  it.each([
    ["i need help", /Happy to help/],
    ["Hi Sid!", /I'm Sid/],
    ["thanks", /welcome/i],
    ["are you a bot", /automated assistant/],
    ["show me examples of your work", /Work page/],
    ["bye", /Thanks for stopping by/],
  ])("answers %s directly", (q, re) => {
    expect(directAnswer(q)?.reply).toMatch(re);
  });
  it("never starts an answer mid-word after a domain such as co.uk", () => {
    const a = siteAnswer("how do I start a project");
    expect(a?.reply).not.toMatch(/^[a-z]{1,3}\. /);
  });
});
