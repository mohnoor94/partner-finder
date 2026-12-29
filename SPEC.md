# HTU Partner Finder - Spec

## Overview
HTU Partner Finder is a single-page web app where HTU students can post project ideas and find teammates by the role they need.

## Tech Stack & Files
Plain HTML, CSS, and JavaScript with no frameworks or build tools. Supabase stores the projects:
- `index.html`: page structure, role filter bar, project cards container, and post form
- `style.css`: clean light theme with HTU red accents, white cards, dark text, and responsive layout
- `app.js`: loading and saving projects, rendering, role filtering, and form submission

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
- **Post a project:** Always-visible form with required inputs for project name, role needed (dropdown with `Frontend`, `Backend`, `Design`, `Mobile`), idea, your name, and contact. Submitting saves the project to `listings`, resets the form, and ensures the new card is visible (resetting the filter to `All` if the active filter does not match).

## Saved Data
Projects are saved in one Supabase table called `listings`, so they are still there after a page refresh.

| Column | Holds |
| --- | --- |
| `id` | Unique ID, created automatically |
| `project` | Project name |
| `role_needed` | `Frontend`, `Backend`, `Design`, or `Mobile` |
| `idea` | Short project description |
| `name` | Project owner's name |
| `contact` | Email, phone, or social handle |
| `posted_at` | Time posted, set automatically; newest shows first |

**Access:** There is no login, so anyone with the link can read every listing, including contacts, and post a new one. Nobody can edit or delete from the site; the project owner removes bad posts in the Supabase dashboard. The form says that contacts are public.

**Limits:** project name 80 characters, idea 500, your name 60, contact 120. None can be blank.

**Connection:** `app.js` calls Supabase with the browser's `fetch` and the publishable key. The secret key never goes in this project. The page opens with a double click on `index.html`, no server needed. It shows the error when loading or posting fails, and a failed post keeps what was typed.

**Starter rows:** four fake projects live in the table, one per role: Campus Eats (`Backend`), Study Room Radar (`Frontend`), Lab Gear Swap (`Design`), and HTU Ride Share (`Mobile`).

## Out of Scope (Not Now)
- Login or user accounts
- Editing or deleting posted projects
