# AGENTS.md — CAET Prep App Build Rules

## Project purpose
This app is a CAET prep platform for entry-level avionics students.
It is NOT a bench technician training app.
It is NOT an advanced avionics troubleshooting platform.

## Instructional architecture (non-negotiable)
Learning Journey != LO Mastery

- Node HTML files are curated micro-lessons (teaching + interaction)
- Checkpoint quizzes are official mastery evidence
- Practice hub is optional repetition and should not alter official mastery by default

## Content boundaries
- Entry-level scope
- Generic shop-safe framing
- No advanced bench repair content
- No advanced integration tasks
- No random generated lessons in production paths

## Build priorities
1. Functionality
2. Stable data contracts
3. Maintainable code
4. Styling later

## Data integrity rules
- Objective IDs must come from objectives_master_map.json
- Checkpoint questions must map to objective IDs
- Node completion and mastery must be stored separately

## UI behavior rules
- Student always sees a clear “next step”
- Practice tools must be labeled as practice (not official mastery)
- Checkpoint result must show objective-level feedback

## Code rules
- Keep modules small
- Prefer pure functions for engines (progress/mastery/scoring)
- Avoid hidden global state
- Use localStorage wrapper, not direct scattered localStorage calls
- Keep file paths predictable for static hosting (GitHub Pages compatible)

## Future-ready constraints
- Make it easy to swap localStorage for Supabase later
- Keep manifest-driven routing
- Keep node player compatible with local static HTML node files
