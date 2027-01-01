# Learn Droid — Pixel Math RPG

A retro 8-bit pixel RPG math trainer for competitive exams (SSC, Banking, Railways, CAT, GRE, etc.), built with **React + TypeScript + Vite + Capacitor**.

## Features

- **Speed Calc Arena**: Fast addition, subtraction, multiplication, division, and mixed drills (`60s Blitz`, `120s Run`, or `Survival 3♥`).
- **Tables Dungeon**: Multiplication tables `2–12`, `12–20`, and `12–25`, plus missing-factor challenges on Knight/Legend difficulty.
- **Fraction Fortress**: Bidirectional high-yield Percentage ↔ Fraction conversions (`1/2` through `1/25` plus common multiples).
- **Power Tower**: Squares (`1²–35²`), Cubes (`1³–20³`), and fast Square/Cube Roots.
- **Divisor Keeps**: Rapid divisibility rule checks (`2–12`) with instant rule explanations on mistakes.
- **Cheat Codex**: Quick-reference tables for `% ↔ Fraction`, Multiplication Tables (`2–25`), Squares/Cubes, and Divisibility Rules.
- **RPG Progression**: XP bar, leveling, hero ranks, streaks, per-dungeon records, and local save persistence.
- **Chiptune SFX & CRT Mode**: Synthesized 8-bit Web Audio sound effects (no external audio files) and toggleable scanlines.
- **Speed Keypad & 4-Choice Modes**: Switch between quick MCQ taps and a fast numeric keypad for arithmetic drills.

## Run Locally

```bash
npm install
npm run dev
```

## Build Production Bundle

```bash
npm run build
```

## Package as an Android App (Capacitor)

`capacitor.config.ts` is already configured with `appId: "com.learndroid.app"` and `webDir: "dist"`.

Once **Android Studio**, **JDK 17+**, and the **Android SDK** are installed on your machine:

```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

From Android Studio, click **Build → Build Bundle(s) / APK(s) → Build APK(s)** to export the Android APK.
