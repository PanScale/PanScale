import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { getAnimationProvider } from "../src/animation";

beforeEach(() => vi.stubGlobal("requestAnimationFrame", undefined));
afterEach(() => vi.unstubAllGlobals());

const pause = () => new Promise((resolve) => setTimeout(resolve, 60));

it("without requestAnimationFrame, a frame has a number for an id and can be cancelled", async () => {
  const provider = getAnimationProvider(null);
  const ran: string[] = [];
  provider.requestFrame(() => ran.push("kept"));
  const id = provider.requestFrame(() => ran.push("cancelled"));
  expect(typeof id).toBe("number");
  provider.cancelFrame(id);
  await pause();
  expect(ran).toEqual(["kept"]);
});
