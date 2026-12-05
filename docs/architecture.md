# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Build route-specific React components that use `src/api/client.ts` for relative `/api` requests, with accessible loading, empty, success, and error states. Keep API response rendering in components and leave fetching behavior in the shared client.
- Logic tier decision: Keep Express routes thin and implement validation and business behavior in explicit `octofitService` functions. Return deliberate 400-404 responses for invalid input or missing records, and reserve 500 responses for unexpected server errors.
- Data tier decision: Put required fields and ObjectId references in Mongoose schemas. Use the shared database configuration and an idempotent seed that upserts stable demo fixtures without deleting unrelated records or stale memberships.
- Activity tracking approach: Validate nonempty and well-formed `userId` and `teamId` values before database lookup, return a 4xx for invalid or missing references, compute positive `points` from `minutes`, and set `occurredAt` when the activity is created.
- Team management approach: Reject teams without a name, preserve the submitted `name` and `mascot`, default `members` to an empty array, and accept existing member ObjectIds while exposing them when listing teams.
- Leaderboard approach: Aggregate `points` by activity `team`, join team names, sort by descending `totalPoints`, and assign sequential 1-based ranks.
- Workout suggestions approach: Find the user by email, choose the matching workout focus from the user's most recent or dominant activity and then fitness goal, include a reason referencing that activity or goal, and return a 404 for an unknown email.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend`
  - Verifies required Mongoose fields, team defaults, activity/workout relationships, and idempotent seed behavior.
  - Run first: if schema validation or seed fixture checks fail, stop and fix the data tier before API work.
- API command: `npm run test:api --prefix octofit-tracker/backend`
  - Verifies activity and team creation, deliberate 4xx responses, leaderboard ranking, and workout matching.
  - Run after the data tier passes: failures here identify missing service behavior or route integration.
- Frontend command: `npm test --prefix octofit-tracker/frontend`
  - Verifies route rendering, API requests, loading/empty/error states, and displayed capability data.
  - Run after API contracts pass: failures should be limited to React components or shared fetch behavior.
- Backend build command: `npm run build --prefix octofit-tracker/backend`
  - Confirms the Express, Mongoose, service, and route TypeScript compiles with no type errors.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend`
  - Confirms React route, API client, component, and Vite integration builds successfully.
