# HTU Partner Finder - Spec

## Overview
HTU Partner Finder is a single-page web app where HTU students can post project ideas and find teammates by the role they need.

## Tech Stack & Files
Plain HTML, CSS, and JavaScript with no frameworks, build tools, or backend:
- `index.html`: page structure, role filter bar, project cards container, and post form
- `style.css`: clean light theme with HTU red accents, white cards, dark text, and responsive layout
- `app.js`: starter project data, rendering, role filtering, and form submission

## Layout & Visual Style
- **Theme:** Clean light background (`#f6f6f7`), white cards with subtle borders, dark charcoal text, and HTU red accents (e.g., `#c8102e`) for primary buttons, active filters, and highlights.
- **Header:** Site title ("HTU Partner Finder") and a brief one-line subtitle.
- **Two-column desktop layout (stacked on mobile):**
  - Always-visible "Post a Project" form on the left (or top on smaller screens).
  - Project board on the right containing the role filter buttons and a responsive grid of project cards.

## Project Card Fields
Every project card displays:
1. **Project name**
2. **Role needed** (displayed as a badge)
3. **Idea** (short project description)
4. **Your name** (project owner)
5. **Contact** (email, phone, or social handle)

## Features
- **See all projects:** Renders all current projects as cards. Newly posted projects appear at the top of the list.
- **Filter by role needed:** Filter buttons for `All`, `Frontend`, `Backend`, `Design`, and `Mobile`. Clicking a role shows only matching cards and highlights the active button. Shows a brief empty-state message if no projects match.
- **Post a project:** Always-visible form with required inputs for project name, role needed (dropdown with `Frontend`, `Backend`, `Design`, `Mobile`), idea, your name, and contact. Submitting adds the project to the in-memory list, resets the form, and ensures the new card is visible (resetting the filter to `All` if the active filter does not match).

## Starter Data (4 Fake Projects)
Preloaded in `app.js` on page load (one per role so every filter has a match):

1. **Campus Eats** | Role: `Backend` | By: Lina | Contact: `lina.htu@example.com`
   - Idea: A campus app for students to check daily cafeteria menus and split group food orders.
2. **Study Room Radar** | Role: `Frontend` | By: Omar | Contact: `@omar.codes`
   - Idea: A live board showing which library and building study rooms are currently open.
3. **Lab Gear Swap** | Role: `Design` | By: Sara | Contact: `sara.design@example.com`
   - Idea: A peer board where engineering students can lend or borrow microcontrollers and lab kits.
4. **HTU Ride Share** | Role: `Mobile` | By: Zaid | Contact: `079-555-0142`
   - Idea: Carpool matching for HTU students commuting from the same neighborhood.

## Out of Scope (Not Now)
- Login or user accounts
- Editing or deleting posted projects
- Saving data across page refreshes (projects live in memory only)
