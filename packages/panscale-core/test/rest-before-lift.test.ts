import { describe, expect, it } from "vitest";
import { Scaler } from "../src/scaler";

const FINGER_PX = 80;

/** Drags up by 80 px in 8 moves, rests, lifts, and runs every frame that follows. */
function drag(restMs: number) {
  const frames: Array<(time: number) => void> = [];
  const scaler = new Scaler(() => {}, {
    bouncing: false,
    locking: false,
    animationProvider: { requestFrame: (tick) => frames.push(tick), cancelFrame: () => {} }
  });
  scaler.setDimensions(400, 800, 3000, 3000);
  scaler.scrollTo(1000, 1000, false);

  let time = 1000;
  scaler.doTouchStart([{ pageX: 200, pageY: 400 }], time);
  for (let move = 1; move <= 8; move++) {
    time += 16;
    scaler.doTouchMove([{ pageX: 200, pageY: 400 - (FINGER_PX / 8) * move }], time);
  }
  const whileDown = scaler.getValues().scrollTop - 1000;
  scaler.doTouchEnd(time + restMs);
  for (let frame = frames.shift(); frame !== undefined; frame = frames.shift()) frame(time);
  return { whileDown, inAll: scaler.getValues().scrollTop - 1000 };
}

describe("a finger that lifts after a drag", () => {
  it.each([0, 100])("glides on when it lifts %i ms after the last move", (restMs) => {
    const { whileDown, inAll } = drag(restMs);
    expect(whileDown).toBeCloseTo(FINGER_PX);
    expect(inAll).toBeGreaterThan(FINGER_PX + 20);
  });

  it.each([101, 400, 2000])("stays where the finger left it after a rest of %i ms", (restMs) => {
    expect(drag(restMs).inAll).toBeCloseTo(FINGER_PX);
  });
});
