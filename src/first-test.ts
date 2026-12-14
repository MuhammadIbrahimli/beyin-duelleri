/** Short tests a link from a video may open first, e.g. /?t=refleks&s=daxilde_v1. */
export const FIRST_TESTS = ["reng-ve-soz", "refleks", "yalanci-yaddas", "eyni-rengdir", "yaddas-zenciri", "cognitive-reflection"];
export const DEFAULT_FIRST_TEST = "reng-ve-soz";

/** The test a newcomer starts with: the one the link asks for if it is short and available, else the default. */
export function pickFirstTest(asked: string | null, available: readonly string[]): string {
  return asked && FIRST_TESTS.includes(asked) && available.includes(asked) ? asked : DEFAULT_FIRST_TEST;
}

/** Newcomer = no finished test on this device and the full home never opened. */
export const newcomer = (runs: number, leftWelcome: boolean) => runs === 0 && !leftWelcome;
