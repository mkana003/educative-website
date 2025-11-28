# Educative Course Platform

A modern, full-stack educational course management platform built with Next.js 16, React 19, and TypeScript.

## Features

✨ **Course Management**

- Browse courses with search and filters (difficulty, tags)
- View detailed course information
- Create and edit courses with validation
- Responsive design with dark/light mode

🛠 **Technical Highlights**

- TypeScript for type safety
- Zod schema validation
- Mock mode for development
- Unit tests with Vitest
- Error boundaries and loading states
- Toast notifications
- Local Express API server included

Setup

1. Install dependencies:

```bash
npm install
```

2. Set API base URL (optional):
   Create `.env.local` and set:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
NEXT_PUBLIC_USE_MOCK=false
```

3. Run the app:

```bash
npm run dev
```

API Expectations

- `GET /courses` → returns `Course[]`
- `GET /courses/:id` → returns `Course`
- `POST /courses` → creates course and returns created `Course` (with `id`)
- `PUT /courses/:id` → updates course and returns updated `Course`
- `DELETE /courses/:id` → deletes course

Local API Server

A lightweight Express server is included for local development.

- Start the API server:

```bash
npm run api
```

- Point the frontend to it with the environment variables shown above.

Endpoints:

- `GET /courses` – list courses (supports `q`, `difficulty`, `tag` query params)
- `GET /courses/:id` – get a single course
- `POST /courses` – create a course (validated via Zod)
- `PUT /courses/:id` – update a course (partial updates allowed)
- `DELETE /courses/:id` – delete a course

## Routes

- `/` → Landing page with hero CTA
- `/courses` → Course list with search/filters
- `/courses/new` → Create new course
- `/courses/[id]` → Course detail view
- `/courses/[id]/edit` → Edit existing course

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed design decisions, scalability considerations, and technical rationale.

## Testing

```bash
npm test           # Run all tests
npm test -- --coverage  # Generate coverage report
```

**Test Coverage:**

- API service functions (mock mode)
- Zod validation schemas
- Form input validation

## Development Mode

**Mock Mode (default)**: Uses in-memory data

```bash
NEXT_PUBLIC_USE_MOCK=true
```

**API Mode**: Connects to backend

```bash
NEXT_PUBLIC_USE_MOCK=false
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

## Troubleshooting

**Port already in use:**

```bash
lsof -ti:3000 | xargs kill  # Kill Next.js
lsof -ti:4000 | xargs kill  # Kill API
```

**Dark mode flicker:**
Theme is persisted to localStorage and applied before first paint via inline script.

**Hydration warnings:**
Suppressed on html/body tags due to theme class injection.

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, CSS Variables
- **Validation**: Zod
- **HTTP**: Axios
- **Testing**: Vitest
- **Backend**: Express, CORS

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # Reusable UI components
├── lib/
│   ├── api/         # API client and services
│   └── validation/  # Zod schemas
api/
└── server.js        # Express API server
```

## Contributing

1. Ensure TypeScript compiles: `npm run build`
2. Run tests: `npm test`
3. Follow existing code style (ESLint)
4. Add tests for new features

## License

MIT
