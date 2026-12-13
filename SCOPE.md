# Scope: portfolio site for the AI Examination Monitor

**Status:** approved 13 December 2026. Each step is reviewed before the next one starts.

## Goal

A simple, polished site that shows a visitor what the project is within a minute, with full documentation for anyone who wants more detail.

## Design

### Staying the same as the first version

- Answer-sheet pink, near-black and ballpoint blue
- The drawn exam hall and clickable students
- Filled and empty answer bubbles for results and navigation
- Bold Archivo headings

### Getting better

- Less text and more white space, with one idea per section
- Pink used more sparingly, for a more mature look
- More refined student drawings
- Smooth, deliberate movement

## Pages

| Page | Content |
|---|---|
| **Home** (`/`) | A one-minute story: exam hall, how it works, video speed vs AI speed, headline results, limits, links |
| **Demo** (`/demo`) | Interactive lab: control the students and adjust the head-turn limit, time between checks and quiet period, then see how alerts change. Labelled as a simulation |
| **Case study** (`/case-study`) | The problem, technology choices, the first head-direction method and its replacement, calibration, the two hidden bugs, full results, what comes next |
| **Docs** (`/docs`) | Setup, running an exam, detection rules, settings, calibration, architecture, API, troubleshooting |

## Animation

- **Three.js, hero only:** the drawn students are flat cut-outs standing in a 3D room. The camera drifts gently with the mouse or scroll.
- **GSAP:** on scroll, one frame moves through each detection step, the 97 result bubbles fill in, and headings appear subtly.
- **Docs:** almost no animation, so they are easy to read.
- **Fallback:** phones and visitors who turn off motion get a lighter version.

## Tech

- React and TypeScript, built with Vite
- React Router
- Tailwind CSS
- GSAP with ScrollTrigger
- Three.js through React Three Fiber

There is no backend.

## Not included

- Real detection in the browser
- Logins
- A blog or CMS
- Changes to the Python project

## Steps

1. Project setup, colours, type and header
2. Hero with the 3D exam hall
3. Rest of Home
4. Demo
5. Case study
6. Docs
7. Phone layout, speed, accessibility and final checks

## Done when

- It works on phone and desktop
- It scrolls smoothly on an ordinary laptop
- It builds without errors
- Every figure matches the project report

## Decisions

| Decision | Agreed |
|---|---|
| Hero style | Drawn cut-outs in a 3D room, not full 3D characters |
| App footage | Launch without it unless there is footage that can be shown publicly, with permission from anyone in it |
| Dark mode | Leave out of the first version |
| Hosting | Vercel |
