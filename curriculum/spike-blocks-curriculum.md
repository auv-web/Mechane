# SPIKE Prime — Blocks (Word Blocks) Curriculum: Noob to Pro

**Primary source:** [primelessons.org Lessons.html](https://primelessons.org/en/Lessons.html) — Units 1–10, by Sanjay & Arvind Seshan (sister site to ev3lessons.com, same authors, same pedagogy).
**Total lessons mapped:** ~40 lessons across 10 official units + Mechane pro-tier capstones.
**Estimated total time:** ~50–65 hours for a true beginner.

---

## Phase 0 — Orientation (read once, before building) (~1 hr)

| Lesson | Why it matters |
|---|---|
| SPIKE Prime vs. EV3 | If you're also doing an EV3 track, this clarifies what transfers directly and what doesn't |
| SPIKE Prime vs. Robot Inventor | Clarifies hub/hardware differences if your kit is Robot Inventor, not SPIKE |
| SPIKE Prime Block Guide | A visual glossary of every block category — bookmark this |
| SPIKE 2 vs. SPIKE 3 and Downgrading Your Hub | SPIKE app has two major versions with different block sets; confirm which your hub runs *before* following lessons, since primelessons.org dual-tracks most content |

---

## Unit 1 — Getting Started (~3 hrs)

| Lesson | Skill |
|---|---|
| How to Use these Lessons | Understand the lesson format |
| Building a Robot | Assemble the standard reference driving base |
| How to Create a Robot in CAD | (Optional/advanced-track) intro to CAD for custom builds |
| Easier Building with SPIKE Prime and Robot Inventor | Build-efficiency tips (element sorting, sub-build order) |
| Installing Software and Firmware | Install the SPIKE app, flash hub firmware |

**You will be able to:** build the base robot and get the SPIKE app talking to the hub over Bluetooth/USB.

---

## Unit 2 — Introduction to Hub and Software (~3 hrs)

| Lesson | Skill |
|---|---|
| Introduction to Hub and Software | Navigate the SPIKE app canvas, hub buttons, and hub display |
| Managing Projects | Organize/save/rename multiple programs on the hub |
| Viewing Sensor Values | Read live sensor data in the app before writing logic |

**Practice project:** Manually rotate each motor and note the live values shown in the app.

---

## Unit 3 — Beginner Movement (~5 hrs)

| Lesson | Skill |
|---|---|
| Configuring Robot Movement | Set wheel diameter/axle-track in the Motion block config for accurate distance units |
| Moving Straight | First "move for X rotations/degrees/cm" program |
| Turning with Gyro | Use the built-in gyro for precise point turns |
| More Accurate Turns | Compensate for turn overshoot/undershoot |
| Gyro Drift | Understand and mitigate gyro drift over long programs |

**Practice project:** Drive a square using gyro-based 90° turns at each corner — confirms the corners are consistently square, not just "close enough."

---

## Unit 4 — Good Practices (~2 hrs)

| Lesson | Skill |
|---|---|
| Backing Up Files - iPad and Chromebook | Prevent lost work on managed/school devices |
| Printing Code | Export a program as an image for notebooks/documentation (FLL judges expect this) |
| Pseudocode | Plan before building — same discipline as the EV3 track |
| Commenting Code | Use Comment blocks so teammates can read your program |

---

## Unit 5 — Sensors (~5 hrs)

| Lesson | Skill |
|---|---|
| Introduction to Force Sensor | Digital press + analog force reading |
| Introduction to Color Sensor | Reflected light and color-id modes |
| Introduction to Distance Sensor | Ultrasonic-style distance-to-object reading |

**Practice project:** Build a simple "vending machine" mission — press the force sensor to trigger a color-sensor-gated dispense sequence.

---

## Unit 6 — Intermediate Programming (~5 hrs)

| Lesson | Skill |
|---|---|
| Using Repeat Blocks | Count-controlled and condition-controlled loops |
| Using Sound Blocks | Audio feedback for debugging and personality |
| Using Light Blocks | Hub LED matrix animations and status indicators |
| Using If-Then Blocks | Branching logic |

**Practice project:** A bang-bang line follower using Repeat + If-Then + the color sensor (mirrors the EV3-Blocks Phase 2 checkpoint) — this is the moment "line follower" clicks conceptually across platforms.

---

## Unit 7 — Intermediate Movement (~4 hrs)

| Lesson | Skill |
|---|---|
| Moving Object with Stall Detection | Detect a stalled motor mid-push and react |
| Basic Line Follower | Full worked example combining Unit 6's concepts |
| Challenges | Open-ended missions to force independent problem-solving |

---

## Unit 8 — Advanced Programming (~7 hrs)

| Lesson | Skill |
|---|---|
| Introduction to Events | Event-driven blocks (button press, sensor threshold) instead of pure top-down sequences |
| Event Synchronization | Coordinate multiple simultaneous event stacks safely |
| Variables | Store/reuse values, the block-editor equivalent of Python variables |
| My Blocks | Package logic into reusable, parameterized custom blocks (identical concept to EV3-G My Blocks) |

**Practice project:** Refactor Unit 6/7's line follower into a My Block (`LineFollowUntilBlack`) with speed and target as parameters — the single most important intermediate-to-advanced jump in the whole course.

---

## Unit 9 — Advanced Movement (~8 hrs)

| Lesson | Skill |
|---|---|
| Acceleration | Software ramp-up/ramp-down to prevent wheel slip |
| Squaring on a Line | Two-color-sensor mat-line alignment for heading correction |
| Proportional Line Follower | Replace bang-bang with error × kP steering |
| Gyro Move Straight | Heading-corrected straight driving |
| PID Line Follower | Full P + I + D line following — the FLL-competition standard |

**Practice project:** Chain Squaring → Gyro Move Straight → PID Line Follower into one continuous, competition-realistic run.

---

## Unit 10 — Additional Competition Skills (~4 hrs)

| Lesson | Skill |
|---|---|
| Debugging | Systematic bug isolation specific to the SPIKE app's execution model |
| Reliability | Why identical code produces inconsistent results on a real mat, and how to design against it |

---

## Phase Pro — Beyond (already buildable in Mechane app)

Maps to the **`spike-scratch`** track already implemented in `src/data/courses.ts`:

| Mechane node | Title | Builds on |
|---|---|---|
| `ss1` | Robust Word Blocks | Unit 8 My Blocks + Unit 10 Reliability |
| `ss2` | Squaring on a Line | Unit 9 Squaring |
| `ss3` | Proportional Gyro Turns | Unit 3 Gyro + Unit 9 Proportional |
| `ss4` | Menu Systems | New: driver-selectable mission architecture (not in primelessons.org's Word Blocks unit list — a genuine "beyond the site" pro skill, mirrored from the EV3 Blocks Menu System lesson) |
| `ss5` | Stall Detection | Unit 7 Stall Detection, formalized as a reusable pattern |
| `ss6` | Data Logging | New: post-match sensor logging, mirrored from the EV3 Blocks Data Logging lesson |

Also worth exploring: LEGO's **Robot Inventor** app shares this same Word Blocks foundation almost 1:1 — the Mechane `robot-inventor` track (`ri1`–`ri4`) is a natural side-quest once Unit 8 (My Blocks) is solid.

---

## Full progression at a glance

```
Orientation (1h) → Unit1 Setup (3h) → Unit2 Hub/SW (3h) → Unit3 Movement (5h)
  → Unit4 Practices (2h) → Unit5 Sensors (5h) → Unit6 Intermediate Prog (5h)
  → Unit7 Intermediate Movement (4h) → Unit8 Advanced Prog (7h)
  → Unit9 Advanced Movement (8h) → Unit10 Competition Skills (4h) → Pro/Beyond
```
