# EV3 — Blocks (EV3-G) Curriculum: Noob to Pro

**Primary source:** [ev3lessons.com](https://ev3lessons.com/en/Lessons.html) — Beginner / Intermediate / Advanced tabs, by Sanjay & Arvind Seshan ("the Makers of EV3Lessons").
**Total lessons mapped:** 61 core lessons across 3 official tiers + Mechane pro-tier capstones.
**Estimated total time:** ~55–70 hours for a true beginner (age 10+, no prior programming).

---

## Phase 0 — Orientation & Setup (~2 hrs)
*Goal: robot physically built, software installed, first program uploaded.*

| Lesson | Skill |
|---|---|
| How to use these lessons | Understand the lesson format and how units build on each other |
| Build a Base Robot | Assemble a standard driving base (the "reference robot" every later lesson assumes) |
| Installing Software and Firmware | Install EV3-G software, flash correct firmware to the brick |
| Introduction to Brick and Software | Navigate the brick menu and the EV3-G desktop UI |
| Common Brick Issues | Diagnose the most frequent beginner errors (USB not detected, firmware mismatch, low battery) |
| Port View | Read live motor/sensor values directly on the brick — your first debugging tool |

**You will be able to:** turn the robot on, connect it to a laptop, and confirm every port is reporting correctly before writing a single line of logic.

**Practice project:** Power on the base robot, open Port View, and record the raw values for each motor while manually spinning the wheels by hand.

---

## Phase 1 — Foundations: Movement & Program Structure (~5 hrs)

| Lesson | Skill |
|---|---|
| Moving Straight | First Move block program — drive forward a set rotation |
| Pseudocode | Plan a program in plain English/diagrams before touching blocks |
| Commenting Code | Document blocks so a teammate (or future you) can read the program |
| Basic Turning | Point turns and swing turns using the Move Steering block |
| Displaying Text and Graphics | Use the Display block for on-brick feedback |
| Custom Images and Sounds | Import custom brick images/sounds for personality and debugging |

**You will be able to:** write a short sequential program that drives a shape (e.g., a square) and prints status messages to the brick screen.

**Practice project:** Program the robot to drive in a square, printing "Side 1", "Side 2"... on the display and playing a beep at each corner.

---

## Phase 2 — Sensors & Control Flow (~8 hrs)

| Lesson | Skill |
|---|---|
| Introduction to Touch Sensor | Read a digital bump sensor |
| Introduction to Color Sensor | Read reflected light / color modes |
| Loops | Repeat blocks — count-controlled and sensor-controlled |
| Switches | If/else branching driven by sensor values |
| Importing Additional LEGO Blocks | Extend the palette with add-on block packs |
| Sound Block | Trigger sounds as feedback/debugging cues |
| Introduction to Ultrasonic Sensor | Measure distance to obstacles |
| Basic Line Follower | First bang-bang line follower using a Switch inside a Loop |
| Moving An Object | Push/carry a mission model with a front attachment |
| Final Challenge / More Challenges | Open-ended missions combining everything above |

**You will be able to:** combine a sensor, a Switch, and a Loop to make the robot react to its environment — the single most important beginner skill in EV3-G.

**Practice project:** Build a zig-zag ("bang-bang") line follower that also beeps and stops when a touch sensor bumper is hit.

**Checkpoint:** if you can explain *why* the line follower zig-zags, you're ready for Phase 3.

---

## Phase 3 — Intermediate Mechanisms & Data (~10 hrs)

| Lesson | Skill |
|---|---|
| Basic Ultrasonic Wall Follower | Maintain a fixed distance from a wall |
| Brick Buttons as Sensors | Use the brick's own buttons as a menu/trigger input |
| Data Wires | Pass live sensor values directly between blocks instead of hard-coded numbers |
| Variables | Store and reuse values across a program |
| My Blocks with Inputs or Outputs | Package repeated logic into a reusable custom block with parameters |
| Moving with My Blocks | Build a distance-based "DriveDistance(cm)" My Block |
| Turning with My Blocks | Build an angle-based "Turn(degrees)" My Block |
| Color Line Follower with My Blocks | Refactor Phase 2's line follower into a clean, reusable My Block |
| Infrared Sensor | Use the IR sensor/beacon for remote control or proximity |
| Debugging Techniques | Systematic isolation of bugs (one block at a time, Port View cross-checks) |
| Move Blocks (deep dive) | Every parameter of the Move/Move Steering/Move Tank blocks |
| Adjusting Motors for Launch | Tune motor power for attachments that launch/flick game pieces |
| Reliability Techniques | Why robots behave inconsistently and how to reduce randomness |
| Color Sensor Calibration | Calibrate black/white thresholds for the specific competition mat |
| Logic Operations and Decision Making | AND/OR/NOT compound conditions |
| Introduction to Parallel Beams | Run two sequences (e.g., drive + arm) at the same time |

**You will be able to:** write parameterized, reusable My Blocks instead of copy-pasting logic — this is the jump from "kid who can make it move" to "kid who can build a maintainable program."

**Practice project:** Build a My Blocks toolkit — `DriveDistance`, `Turn`, `LineFollowUntil` — then use only those three blocks to complete a 3-mission run.

---

## Phase 4 — Advanced Movement & Control (~12 hrs)

| Lesson | Skill |
|---|---|
| Parallel Beam Synchronization | Coordinate two simultaneous sequences without race conditions |
| Arrays | Store and iterate over lists of values |
| Introduction to Proportional Control | Replace bang-bang with error × gain steering |
| Proportional Line Follower | Full proportional line-following implementation |
| Proportional Control with the Sound Sensor | Apply the same P-control concept to a different sensor (transfers the concept) |
| PID Line Follower | Add Integral and Derivative terms for fast, smooth following |
| Comparing Line Followers | Benchmark bang-bang vs. P vs. PID objectively |
| Ramping Up | Software acceleration/deceleration ramps to avoid wheel slip |
| Introduction to Gyro Sensor and Drift | Understand the gyro and why it drifts over time |
| Gyro Sensor - Turns and Lag | Precise gyro-based turning, accounting for sensor lag |
| Gyro Move Straight | Heading-correction while driving straight |
| Stall Detection | Detect a stalled motor and react (e.g., abort an arm movement) |
| Squaring on Lines | Use two color sensors against a mat line to correct heading precisely |

**You will be able to:** implement PID line following and gyro-corrected driving — the two techniques that separate hobby robots from competition robots.

**Practice project:** Convert your Phase 3 line follower to full PID, then chain it with a gyro turn and a squaring maneuver into one continuous run.

---

## Phase 5 — Competition Engineering (~10 hrs)

| Lesson | Skill |
|---|---|
| Menu System | Build a driver-selectable mission menu using brick buttons |
| Data Logging | Record sensor data during a run for post-match analysis |
| Bluetooth | Brick-to-brick or brick-to-computer wireless communication |
| Daisy Chaining | Chain a second EV3 brick for extra motor/sensor ports |
| Random Block | Controlled randomness (e.g., mixed practice-run variation) |
| Files | Read/write files on the brick for persistent data |
| NXT Light Sensors in EV3 | Backward compatibility with legacy NXT sensors |

**You will be able to:** build a competition-ready program architecture: a menu that launches independent, reliable missions, with logging for debugging between runs.

**Practice project:** Build a full menu system with 4 selectable missions, each using My Blocks from Phase 3–4, with data logging enabled for the whole match.

---

## Phase 6 — Pro / Beyond (already buildable in Mechane app)

These map to the **`ev3-scratch`** track already implemented in `src/data/courses.ts`:

| Mechane node | Title | Builds on |
|---|---|---|
| `es1` | Mission Menus | Phase 5 Menu System |
| `es2` | Line Tracking | Phase 4 PID/Proportional |
| `es3` | Gear Ratios | Hardware mechanical-advantage theory beyond EV3-G's own lessons |
| `es4` | Cascading Variables | Phase 3 Variables + Phase 5 architecture |
| `es5` | Attachment Design | Physical engineering — mechanisms, not just code |
| `es6` | The Seshan Way | Meta-lesson: the coaching philosophy behind ev3lessons.com itself |

Also worth exploring at this stage: **Beyond/Beyond EV3-G tabs** (Importing Third Party Blocks, PixyCam, Mindsensors PSP-Nx Controller, EV3 + Raspberry Pi, EV3Dev) — optional extensions once the core 61 lessons are second nature.

---

## Full progression at a glance

```
Setup (2h) → Foundations (5h) → Sensors & Logic (8h) → Intermediate (10h)
  → Advanced Movement (12h) → Competition Engineering (10h) → Pro/Beyond
```
