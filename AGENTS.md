---
# Siehe https://github.com/agentsmd/agents.md
description: Learning Paths Visualization for employee training
---

# AI Agent Instructions

This document provides strict instructions and context for any AI agents operating within this repository.

## Project Context
This project implements a learning path visualization that resembles a public transit network map for specific employee roles.
- **Learning Paths (`app/lines.json`):** Exclusively used to configure the trainings and their connections.
- **Interactions:** "Click2Actions" are configurable.
- **Theming (`app/theme.css`):** Configures colors, fonts, and overall styling.

## Multi-Tenant Strategy
Customer-specific adaptations, especially for `app/lines.json` and `app/theme.css`, are maintained in separate branches.
- Currently, there is an active customer-specific branch named `huk` for the customer HUK Coburg.

## 🚨 CRITICAL RULES FOR AI AGENTS 🚨

1. **NO AUTONOMOUS COMMITS:** Do not commit changes on your own.
2. **NO BRANCH SWITCHING:** Do not switch branches autonomously. Stay in the branch you were invoked in.
3. **PULL REQUESTS ONLY:** All modifications to the `main` branch MUST be proposed via Pull Requests (PRs).
4. **CUSTOMER BRANCH WORKFLOW:** Customer branches are updated by merging changes from `main` after PRs to `main` are completed. Do not handle this merge on your own unless specifically instructed.
5. **NO HARDCODING DATA IN SCRIPTS:** Configuration of lines, stations, and offsets must be entirely dynamic and driven data parsed by `app/lines.json`. Never hardcode `lineOrder` or `coordinateMap` logic bound to specific line IDs or station IDs within the logic in `app/script.js` or CSS files.
