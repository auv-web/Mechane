# EV3 — Python (MicroPython) Curriculum: Noob to Pro

**Primary sources:**
- [ev3lessons.com](https://ev3lessons.com/en/Lessons.html?tab=beginner) — official MicroPython slide sets attached to select beginner lessons (`py-Installing.pdf`, `py-MovingStraight.pdf`, etc.). This official set is intentionally thin — LEGO/EV3Lessons treat MicroPython as a Python-literate learner's alternative track, not a full parallel curriculum.
- **"EV3 MicroPython Lessons and Tutorials"** YouTube playlist (community course, numbered "Lesson N | EV3 MicroPython") — this is the practical, full-course backbone requested, filling the gap the official site leaves. Confirmed entries found: *Lesson 2 — Installing the EV3 MicroPython Extension and Connecting your EV3*; *Lesson 4 — What are Sensors and how they Improve your Programming*; *Lesson 11 — Multithreading (Event Programming/Parallel Beams)*. Treat the numbers between these as the natural topic progression (basics → motors → sensors → control structures → concurrency) and confirm exact titles against the live playlist as you reach each one, since some episode titles couldn't be verified individually.
- Mechane app's own **`ev3-python`** track (`src/data/courses.ts`) — picks up exactly where the above leaves off, at university level.

**Estimated total time:** ~50–65 hours, *assuming basic Python syntax (variables, loops, functions) is already known*. If not, insert a "Python itself" pre-phase (see Phase 0.5).

---

## Phase 0 — Setup (~2 hrs)

| Lesson | Skill |
|---|---|
| ev3lessons.com: *py-Installing* | Flash the microSD card with the LEGO EV3 MicroPython image, install VS Code + the EV3 MicroPython extension |
| Playlist Lesson 2: *Installing the EV3 MicroPython Extension and Connecting your EV3* | Pair the extension with the physical brick over USB/Bluetooth/WiFi dongle |
| ev3lessons.com: *py-Introduction to Brick and Software* | Understand the file-upload-and-run model (different from EV3-G's drag-and-drop) |

**You will be able to:** write a one-line `print("hello")` MicroPython file, upload it, and see it run on the brick.

---

## Phase 0.5 — Python Itself (skip if you already know Python) (~8 hrs)

Not part of either site's curriculum, but a hard prerequisite: variables, `if`/`elif`/`else`, `for`/`while` loops, functions with parameters and return values, lists, and basic classes. Mechane's standalone **`python`** track (`p1`–`p6`) covers this at exactly the right depth if you want it in-app rather than external.

---

## Phase 1 — Foundations: Motors & Movement (~6 hrs)

| Lesson | Skill |
|---|---|
| ev3lessons.com: *py-Port View* | Read live motor/sensor state — MicroPython's equivalent debugging tool to EV3-G's Port View |
| ev3lessons.com: *py-Moving Straight* | `Motor()` objects, `run_for_rotations()`, `run_for_seconds()` |
| ev3lessons.com: *py-Basic Turning* | Differential drive turning by running two motors at different speeds |
| Playlist, early lessons (~3) | `ev3` module basics: importing `ev3dev2`/official EV3 MicroPython API, brick buttons, brick display/print |

**You will be able to:** drive a square using nothing but `Motor` objects and `sleep`, printing status to the brick screen between moves.

**Practice project:** Port your EV3-Blocks "drive a square" program (from the Blocks curriculum, Phase 1) into pure MicroPython — a great way to *feel* the difference between visual blocks and text code doing the identical job.

---

## Phase 2 — Sensors & Control Flow (~8 hrs)

| Lesson | Skill |
|---|---|
| Playlist Lesson 4: *What are Sensors and how they Improve your Programming* | Why/when to read a sensor instead of hard-coding timing |
| Playlist, sensor-focused lessons (~5–8) | Touch sensor, color sensor (reflected light + color id), ultrasonic distance, gyro angle — one MicroPython class per sensor type |
| — | `if`/`while` loops gated on live sensor values (the Python equivalent of EV3-G's Switch + Loop combo) |

**You will be able to:** write a bang-bang line follower and an obstacle-stop routine using `while True:` loops and `if`/`else` on sensor readings.

**Practice project:** Same bang-bang line follower + touch-sensor bump-stop as the Blocks curriculum's Phase 2 checkpoint, but in MicroPython — confirm you get equivalent (if less smooth) behavior.

---

## Phase 3 — Intermediate: Functions, Data, and Reliability (~10 hrs)

| Lesson | Skill |
|---|---|
| Playlist, mid-series lessons (~9–10) | Writing your own functions with parameters (the code equivalent of "My Blocks") — `def drive_distance(cm):` |
| — | Lists/arrays for storing calibration data (black/white thresholds, gyro offsets) |
| — | Debugging via `print()` statements and the brick console/log |
| — | Reliability patterns: timeouts on `while` loops, defensive `try/except` around sensor reads |

**You will be able to:** refactor Phase 2's line follower into reusable, parameterized functions — no copy-pasted blocks of logic.

**Practice project:** Build a small function library (`drive_distance()`, `turn_degrees()`, `line_follow_until_black_cross()`) and use only those functions to complete a 3-mission run — mirrors the Blocks-curriculum Phase 3 checkpoint exactly.

---

## Phase 4 — Advanced Movement & Control (~10 hrs)

| Lesson | Skill |
|---|---|
| Playlist, control-theory lessons (~mid-teens) | Proportional line following: `error = reading - TARGET`, `steering = error * kP` |
| — | Full PID line following — the same P/I/D structure taught on primelessons.org/ev3lessons.com for EV3-G, ported to Python's cleaner math syntax |
| — | Gyro heading correction while driving straight |
| — | Squaring on a line using two color sensors |

**You will be able to:** implement and tune a PID line follower entirely in code — same algorithm as Blocks Phase 4, but now you own every constant and can log/tune them without opening a visual editor.

**Practice project:** Port your Blocks-curriculum PID line follower (if you did that track) to MicroPython and compare tuning behavior. If EV3 Python is your only track, build it fresh using the Phase 3 function library.

---

## Phase 5 — Concurrency & Architecture (~8 hrs)

| Lesson | Skill |
|---|---|
| Playlist Lesson 11: *Multithreading (Event Programming/Parallel Beams)* | Run two behaviors simultaneously (e.g., drive-and-watch-for-bump) using Python's `_thread`/`threading` — the code equivalent of EV3-G's Parallel Beams |
| — | Event-driven structure: a background thread polling sensors, a main thread running mission logic, communicating via shared flags |
| — | Menu system: brick-button-driven mission selector, same purpose as Blocks Phase 5's Menu System but as a `while` loop over button state |

**You will be able to:** structure a full competition run as a menu of missions, each potentially running a watchdog thread (e.g., auto-abort if stalled).

---

## Phase 6 — Pro / Beyond (already buildable in Mechane app)

These map to the **`ev3-python`** track already implemented in `src/data/courses.ts` — this is genuinely university-level, beyond anything either site or the YouTube playlist covers:

| Mechane node | Title | Builds on |
|---|---|---|
| `ep1` | EV3 MicroPython API | Formalizes everything in Phases 0–2 into full API fluency |
| `ep2` | PID Line Following | Deepens Phase 4's PID with tuning theory |
| `ep3` | Odometry & Kinematics | Wheel-encoder + trig-based position tracking — dead reckoning beyond simple distance/turn calls |
| `ep4` | Multi-Threading | Formalizes Phase 5's concurrency into robust patterns (locks, queues) |
| `ep5` | TCP/IP Sockets | Brick-to-computer networking — telemetry dashboards, remote control |
| `ep6` | Robot Operating System | Bridging EV3 MicroPython concepts into full ROS nodes — the "professional robotics" ceiling |

---

## Full progression at a glance

```
Setup (2h) → [optional: Python itself (8h)] → Foundations (6h) → Sensors & Logic (8h)
  → Intermediate (10h) → Advanced Movement (10h) → Concurrency (8h) → Pro/Beyond
```
