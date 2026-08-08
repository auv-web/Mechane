
# Mechane Curriculum — Noob to Pro

Four complete curricula, one per course offered in the Mechane app, built from real published course structures:

| Course | File | Primary source(s) |
|---|---|---|
| EV3 — Blocks (EV3-G) | [ev3-blocks-curriculum.md](ev3-blocks-curriculum.md) | ev3lessons.com (Beginner/Intermediate/Advanced tabs) |
| EV3 — Python (MicroPython) | [ev3-python-curriculum.md](ev3-python-curriculum.md) | ev3lessons.com Python lessons + Zain Khan's "EV3 MicroPython Lessons and Tutorials" playlist |
| SPIKE Prime — Blocks (Word Blocks) | [spike-blocks-curriculum.md](spike-blocks-curriculum.md) | primelessons.org Lessons.html (Units 1–10) |
| SPIKE Prime — Python (MicroPython) | [spike-python-curriculum.md](spike-python-curriculum.md) | primelessons.org PyLessons.html (Units 1–6) + Creator Academy Australia's SPIKE Prime Python series |

## Why these two sites split the way they do

primelessons.org and ev3lessons.com are run by the same authors (Sanjay & Arvind Seshan, FLL/FTC coaches) — primelessons.org covers **SPIKE Prime / Robot Inventor**, ev3lessons.com covers **EV3**. Their lesson numbering, unit order, and terminology ("My Blocks", "Squaring on a Line", "Reliability", PID progression) are consistent across both sites, which is why all four curricula below share the same skeleton:

**Setup → Foundations → Sensors & Logic → Intermediate Mechanisms → Advanced Movement (Gyro/Proportional/PID) → Competition Engineering → Pro/Beyond**

The YouTube channels plug into this skeleton as **supplementary, project-based reinforcement** — they're not a substitute for the structured lessons, they're where a learner *applies* what a lesson just taught to a whole build/program. Each curriculum tells you exactly where to slot each video.

## How to read a curriculum file

Each phase lists:
- **Lessons** — exact titles from the source site (or channel), so you can look them up directly.
- **You will be able to** — the skill checkpoint, so a beginner can self-assess.
- **Practice project** — a build-and-code milestone that forces you to combine the phase's lessons.
- **Est. time** — rough hours for a genuine beginner working at a normal pace (not a speedrun).

Pro-tier phases point at lesson nodes that already exist in the Mechane app's course data (`src/data/courses.ts` — tracks `ev3-scratch`, `ev3-python`, `spike-scratch`, `spike-python`) so the plan connects directly to what's already buildable in-app.
