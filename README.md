# FIRST NOTE — Badge Presentation Sprint

Entry for the make.fun bounty **FIRST NOTE: Badge Presentation Sprint** — a presentation of the
SYMPHONY Music Passport stamp **FIRST NOTE**, earned on day 1 of the Soundcheck streak.

![make.fun bounty](https://make.fun/badge/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52.svg)
![rank](https://make.fun/badge/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52/andrean9/badge-sprint-first-note/rank.svg)
![reward](https://make.fun/badge/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52/andrean9/badge-sprint-first-note/reward.svg)

Bounty: https://make.fun/bounty/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52

## What this is

A real screenshot of the Detail Passport for **andrean.ai** — Prelude Pass **#1050** (soulbound,
registered on BNB Smart Chain) — cropped tight from the melody box to the bottom of the stamp row.
It shows the three things the judges ask for, all readable at a glance:

- **Name:** andrean.ai
- **Pass:** #1050
- **Melody:** G4 · D4 · E4 · C4 · E5 · E4 · D4 · G4
- **Stamp:** FIRST NOTE — Day 1 · Earned (the only gold/earned stamp of the five)

## Program

`main.ts` (Node 22, zero dependencies, no network) reads `assets/entry.png`, validates it
(PNG signature, IHDR, at most 1024×1024, at most 1 MiB), and writes a byte-identical copy to
`/output/entry.png`, verifying the copy and printing its SHA-256 and dimensions.

## Verification

The passport data is read from the SYMPHONY contracts on BNB Smart Chain: the Pass (#1050) and
the FIRST NOTE badge (tokenId 619, streak 1) are on-chain, and the melody is derived from the
holder's own address. The screenshot is the real Detail Passport page, not a mock-up.
