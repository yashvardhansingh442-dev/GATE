# GATE Preparation

Personal preparation tracker for **GATE DA** (Data Science and Artificial Intelligence) and **GATE ME** (Mechanical Engineering).

This repo holds my syllabus progress, notes, previous-year question (PYQ) practice, mistake logs, and mock test results for both papers. It is a working tracker, not a showcase.

## Why

I am preparing for GATE to get into a master's program focused on robotics and AI research. My long-term goal is to build a humanoid robotics and AGI-focused venture, and a strong foundation in mathematics, machine learning, and mechanics, backed by a research environment like IISc Bangalore, is the path I want to take there.

This repo keeps that preparation honest: what I have covered, what I keep getting wrong, and how my mock scores are moving.

## Structure

```
GATE/
├── GATE-DA/
│   ├── Syllabus/            official PDFs and Syllabus_tracker.md
│   ├── notes/               General-Aptitude/, Linear-Algebra/
│   ├── GATE_DA_2027_47_Day_Tracker.html
│   ├── GateDATracker.html
│   ├── GateDATracker.jsx
│   ├── mock-log.md
│   └── pyq-log.md
├── GATE-ME/
│   ├── Syllabus/            official PDFs and Syllabus_tracker.md
│   ├── GateMETracker.jsx
│   ├── mock-log.md
│   └── pyq-log.md
├── pyproject.toml           reference book list
├── README.md
└── LICENSE
```

Reference books stay in local `books/` folders, which Git ignores.

## What each file is for

| File | Purpose |
|---|---|
| `Syllabus/Syllabus_tracker.md` | Every topic in the official syllabus, with its status |
| `GATE_DA_2027_47_Day_Tracker.html` | Day-by-day GATE DA syllabus plan |
| `mock-log.md` | Score and weak areas for each mock test |
| `pyq-log.md` | PYQ practice by subject and year |
| `notes/` | Topic notes |

## Log formats

**mock-log.md**

| Date | Mock | Score /100 | Time used | Weak areas | Action |
|---|---|---|---|---|---|

**pyq-log.md**

| Subject | Topic | Year | Attempted | Correct | Notes |
|---|---|---|---|---|---|

## How I use this repo

1. Pick a topic from the paper's `Syllabus_tracker.md` and update its status as I go.
2. Study, then solve PYQs on that topic and record them in `pyq-log.md`.
3. Note why each wrong answer happened in the `Notes` column.
4. Take a full mock on a fixed day each week and log it in `mock-log.md`.
5. Review PYQ notes and weak areas before the next mock.

## Rules

- Keep it small. If an update takes more than 5 minutes, it is too heavy.
- Practice and mocks matter more than neat notes.
- Revise from your mistakes, not from scratch.
