---
"@panscale/core": patch
---

A drag that rests for more than 100 ms before the finger lifts no longer glides on. The time passed to `doTouchEnd` is now compared with the last move.
