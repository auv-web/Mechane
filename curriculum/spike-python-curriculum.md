# SPIKE Prime — Python Curriculum: Noob to Pro

**Primary sources:**
- [primelessons.org PyLessons.html](https://www.primelessons.org/en/PyLessons.html) — Units 1–6, dual-tracked for SPIKE 2 vs. SPIKE 3 Python.
- **Creator Academy Australia** YouTube channel — "Python Tutorials for SPIKE Prime" playlist (Getting Started → Gyro/Distance/Force → Line Following → live GitHub demo) plus their named-robot project lessons (*Grabber*, *Hopper*, *Leo the Trainer*, *Break Dancer*), which are practical builds slotted under LEGO's official SPIKE unit names (Invention Squad, Life Hacks).
- Mechane app's own **`spike-python`** track (`src/data/courses.ts`) for the pro/capstone tier — this one is already extremely well developed in-app (6 deep lessons), so Phase Pro below is short by design: go use it.

**Estimated total time:** ~55–70 hours for a true beginner (assumes no prior Python; if you know Python already, skip Unit 3 and save ~12 hrs).

---

## Phase 0 — Orientation (~1 hr)

| Lesson | Why it matters |
|---|---|
| SPIKE Prime vs. EV3 | Cross-reference if you're doing both tracks |
| SPIKE Prime vs. Robot Inventor | Confirms hardware/software compatibility |
| SPIKE 2 vs. SPIKE 3 and Downgrading Your Hub | **Critical**: confirm which SPIKE app version you're on before following any dual-tracked lesson below — SPIKE 3's Python API (`motor_pair`, `hub.motion`) differs from SPIKE 2's |

---

## Unit 1 — Overview (~2 hrs)

| Lesson | Skill |
|---|---|
| How to Use these Lessons | Understand the dual-track format |
| Building a Robot | Assemble the standard reference base |
| How to Create a Robot in CAD | Optional CAD intro |
| Easier Building with SPIKE Prime and Robot Inventor | Build efficiency tips |
| Installing Software and Firmware | Set up the SPIKE app + Python editor mode |

**Companion video:** Creator Academy Australia — *"Python for SPIKE Prime (LEGO 45678) Part 1: Getting Started Tutorial"* — watch right after installing software, before Unit 2, to see the Python editor live on real hardware.

---

## Unit 2 — Introduction to Software and Hub (~3 hrs)

| Lesson | Skill |
|---|---|
| Introduction to Hub and Software (SPIKE 2 / SPIKE 3 tracks) | Navigate the Python-mode editor and hub |
| Managing Projects | Organize saved Python files |
| Viewing Sensor Values (SPIKE 2 / SPIKE 3 tracks) | Print live sensor readings to the console before writing logic |

**Practice project:** Write a one-file script that prints every port's sensor value in a loop — your Python equivalent of "Port View."

---

## Unit 3 — Introduction to Python (~14 hrs — skip if Python is already known)

| Lesson | Skill |
|---|---|
| Data Types and Variables | int/float/str/bool, assignment |
| Conditionals | `if`/`elif`/`else` |
| Using Loops | `for`/`while`, `break`/`continue` |
| Functions | `def`, parameters, return values |
| Lists and Tuples | Ordered collections, indexing, unpacking (used constantly for `yaw_pitch_roll()`-style sensor tuples) |
| Dictionaries and Sets | Key-value storage |
| Object Oriented Programming | Classes, `__init__`, methods |
| Recursion | Self-calling functions |
| Commenting Code | `#` comments and docstrings |
| Importing Custom Libraries | `import`, building your own helper module |

**Companion video:** Creator Academy Australia's *"SPIKE Prime GitHub Tutorial (Live Python Demonstration)"* — shows a real project repo structure, useful right after "Importing Custom Libraries" to see modules used beyond a single file.

**Practice project:** Write a small `robot_utils.py` module with a class wrapping distance-to-degrees conversion math, then import and use it from a main script.

---

## Unit 4 — Movement (~6 hrs)

| Lesson | Skill |
|---|---|
| Configuring Robot Movement | `motor_pair.pair()`, wheel diameter math |
| Moving Straight | `move_for_degrees()`, `move_for_time()` |
| Turning with Gyro | `hub.motion.yaw_pitch_roll()`-based turns |
| More Accurate Turns | Compensating for turn overshoot |

**Companion video:** Creator Academy Australia — *"Break Dancer" Python Beginners Lesson (Life Hacks/Breakdance unit)* — a full sequenced-motor-movement project that reinforces `move_for_degrees()` and timing without sensors yet.

**Practice project:** Drive a square using gyro-based turns — same checkpoint as the Blocks track, now in Python, so you can directly compare the code density.

---

## Unit 5 — Sensors and Outputs (~10 hrs)

| Lesson | Skill |
|---|---|
| Introduction to Force Sensor | `force_sensor` module |
| Introduction to Color Sensor | `color_sensor.reflection()` vs `.color()` |
| Introduction to Distance Sensor | `distance_sensor` module |
| Using Speaker Functions | `hub.sound.beep()` |
| Using Light Functions | `hub.light_matrix.write()`/animations |
| Basic Line Follower | Bang-bang follower in Python |
| Challenges | Open-ended sensor-combination missions |

**Companion videos:** Creator Academy Australia —
- *"Basic Python Tutorial SPIKE Prime: Part 2 — Gyro, Distance, Force Sensor"* (watch alongside the Force/Distance lessons above)
- *"Grabber" Python Beginners Lesson (Invention Squad/Super Cleanup unit)* and *"Hopper" Python Beginners Lesson (Invention Squad/Hopper Race unit)* — force/distance-sensor-driven attachment projects
- *"Leo the Trainer" Python Lesson (Life Hacks/Repeat 5 Times unit)* — reinforces loops (Unit 3) combined with sensor input

**Practice project:** Build the "vending machine" mission from the Blocks track (force sensor → color-gated dispense), now in Python — confirms sensor-module fluency.

---

## Unit 6 — Advanced Programming (~10 hrs)

| Lesson | Skill |
|---|---|
| Moving Object with Stall Detection | Detect stalled `motor_pair` mid-push |
| Squaring on a Line | Dual color-sensor mat alignment |
| Proportional Line Follower | `error = reflection - TARGET; steering = error * kP` |
| Gyro Move Straight | Heading-corrected straight driving |
| PID Line Follower | Full P + I + D control loop |
| Reliability | Designing against real-mat inconsistency |

**Companion video:** Creator Academy Australia — *"SPIKE Prime 3.x Python Tutorial: Part 3 — Line Following"* — watch alongside Proportional/PID lessons for a second worked example with different tuning constants.

**Practice project:** Chain Squaring → Gyro Move Straight → PID Line Follower into one run — the same capstone checkpoint as the Blocks curriculum, now proving out full feature parity between the two languages.

---

## Phase Pro — Beyond (already buildable in Mechane app)

This is where primelessons.org's own curriculum ends and the Mechane **`spike-python`** track (`sp1`–`sp6`) picks up — already implemented in `src/data/courses.ts` at real depth (async/await `runloop`, IMU calibration, full PID tuning theory, acceleration ramps, competition architecture):

| Mechane node | Title | Builds on |
|---|---|---|
| `sp1` | Getting Started with Python (Motor Control Basics) | Formalizes Units 2–4 into full async/await API fluency (`runloop`, `motor_pair`, hub buttons) |
| `sp2` | Advanced Sensing (IMU Calibration & Yaw) | Deepens Unit 6's gyro use — full 6-axis IMU, gesture detection, drift correction strategy |
| `sp3` | Proportional Line Following | Formalizes Unit 6's proportional lesson with clamping, noise smoothing, dual-sensor exit conditions |
| `sp4` | PID Line Following | Deepens Unit 6's PID lesson with anti-windup and the P→D→I tuning order |
| `sp5` | Gyro Acceleration | New: software ramp profiles + gyro correction combined — genuinely "beyond the site" |
| `sp6` | Competition Architecture | New: full project-management/menu architecture for a real competition season |

---

## Full progression at a glance

```
Orientation (1h) → Unit1 Overview (2h) → Unit2 Hub/SW (3h)
  → [Unit3 Python Itself (14h) — skip if known] → Unit4 Movement (6h)
  → Unit5 Sensors (10h) → Unit6 Advanced Programming (10h) → Pro/Beyond
```
