import { describe, expect, it } from "vitest";
import { DEFAULT_FIRST_TEST, FIRST_TESTS, newcomer, pickFirstTest } from "../src/first-test";
import { EXPERIMENTS } from "../shared/experiments";

const available = EXPERIMENTS.map((e) => e.slug as string);

describe("newcomer first screen", () => {
  it("starts with the default short test", () => {
    expect(pickFirstTest(null, available)).toBe(DEFAULT_FIRST_TEST);
    expect(available).toContain(DEFAULT_FIRST_TEST);
  });
  it("opens the short test a video link asks for", () => {
    expect(pickFirstTest("refleks", available)).toBe("refleks");
  });
  it("ignores unknown or long tests in the link", () => {
    expect(pickFirstTest("hanoi", available)).toBe(DEFAULT_FIRST_TEST);
    expect(pickFirstTest("<script>", available)).toBe(DEFAULT_FIRST_TEST);
  });
  it("every first test is a real, available experiment", () => {
    for (const s of FIRST_TESTS) expect(available).toContain(s);
  });
  it("only a device with no finished test that never left the welcome is a newcomer", () => {
    expect(newcomer(0, false)).toBe(true);
    expect(newcomer(1, false)).toBe(false);
    expect(newcomer(0, true)).toBe(false);
  });
});
