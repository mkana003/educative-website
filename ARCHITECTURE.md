# Architecture Documentation

## Project Overview

Educational course management platform built with Next.js 16, React 19, and TypeScript. The application allows users to browse, create, edit, and manage educational courses with a modern, responsive UI.

## Design Decisions

### 1. Technology Stack

**Frontend Framework: Next.js 16 with App Router**

- **Rationale**: Latest Next.js provides excellent SSR/CSR balance, built-in routing, and optimized performance
- **Benefits**: Better SEO, faster initial load, automatic code splitting
- **Trade-offs**: Steeper learning curve for App Router conventions, but better long-term maintainability

**UI Styling: Tailwind CSS v4 + CSS Variables**

- **Rationale**: Utility-first approach with custom design system via CSS variables
- **Benefits**: Fast development, easy theming (dark/light mode), small bundle size
- **Trade-offs**: Inline styles can be verbose, but provides flexibility without component library lock-in

**State Management: React Hooks + Context**

- **Rationale**: Built-in React features sufficient for current scope
- **Benefits**: No additional dependencies, simpler mental model
- **Scalability**: Can migrate to Zustand/Redux if global state complexity increases

**Data Validation: Zod**

- **Rationale**: Type-safe schema validation with excellent TypeScript integration
- **Benefits**: Runtime validation matches compile-time types, clear error messages
- **Use cases**: Form validation, API response validation

**HTTP Client: Axios**

- **Rationale**: Rich feature set (interceptors, timeout, error handling)
- **Benefits**: Better error handling than fetch, request/response interceptors for cross-cutting concerns
- **Implementation**: Centralized client with timeout, error transformation

### 2. Architecture Patterns

#### Separation of Concerns

```
src/
├── app/              # Next.js pages & routes (presentation layer)
├── components/       # Reusable UI components
├── lib/
│   ├── api/         # API client & services (data access layer)
│   └── validation/  # Zod schemas (business rules)
└── api/             # Local Express server (backend)
```

#### API Layer Design

- **Mock Mode**: Environment variable toggle for development/testing without backend
- **Dynamic Imports**: Lazy-load axios client to avoid test serialization issues
- **Single Responsibility**: Each service function handles one operation

#### Component Design

- **Composition**: Small, focused components (CourseCard, CourseForm, LoadingSpinner)
- **Controlled Components**: Form state managed by React, not DOM
- **Client/Server Split**: Minimize client bundle by using Server Components where possible

### 3. Scalability Considerations

#### Current Scale (MVP)

- In-memory data store (mock/local API)
- Client-side filtering/search
- Simple CRUD operations

#### Future Scale Preparation

1. **Database Integration**: API server ready to swap in Postgres/MongoDB
2. **Pagination**: API supports query params (q, difficulty, tag) - add limit/offset
3. **Caching**: Axios interceptors can add cache headers, React Query for client cache
4. **Authentication**: Interceptors ready for JWT token injection
5. **Deployment**: Vercel for frontend, Railway/Fly.io for API backend

#### Code Extensibility

- **Type Safety**: TypeScript interfaces define contracts
- **Validation Layer**: Centralized Zod schemas prevent invalid data
- **Error Boundaries**: Global and route-level error handling
- **Toast System**: Centralized user feedback mechanism

### 4. Performance Optimizations

#### Implemented

- **Code Splitting**: Next.js automatic route-based splitting
- **Dynamic Imports**: Client lazy-loaded only when needed
- **CSS Variables**: Instant theme switching without JavaScript
- **Memoization**: useMemo for filtered course lists
- **Loading States**: Skeleton screens and spinners improve perceived performance

#### Future Improvements

- Image optimization with next/image
- Virtual scrolling for large course lists (react-window)
- Service Worker for offline support
- CDN for static assets

### 5. Error Handling Strategy

#### Layers

1. **Network Layer**: Axios interceptor catches timeouts, connection errors
2. **API Layer**: Try-catch in service functions with typed errors
3. **UI Layer**: Error boundaries for unexpected React errors
4. **User Feedback**: Toast notifications for user-facing errors

#### Error Types

- **Validation Errors**: Caught by Zod, shown in form/toast
- **Network Errors**: Caught by interceptor, user-friendly messages
- **Not Found**: Specific UI for missing resources
- **Server Errors**: Generic error page with retry option

### 6. Testing Strategy

#### Current Coverage

- **Unit Tests**: API service functions (mock mode)
- **Validation Tests**: Zod schema edge cases
- **Test Environment**: Vitest with fork pool for isolation

#### Production Readiness

- Add integration tests (E2E with Playwright)
- Component tests with React Testing Library
- API contract tests
- Accessibility tests (axe-core)

### 7. Dark Mode Implementation

#### Approach: CSS Variables + localStorage

- **Challenge**: Prevent flash of wrong theme (FOUT/FOUC)
- **Solution**: Blocking script in <head> applies class before first paint
- **Hydration**: suppressHydrationWarning prevents mismatch warnings
- **User Preference**: Persisted to localStorage, restored on mount

### 8. Developer Experience

#### Quick Start

```bash
npm install
npm run dev     # Frontend (localhost:3000)
npm run api     # Backend (localhost:4000)
npm run test    # Run unit tests
```

#### Environment Variables

- `NEXT_PUBLIC_USE_MOCK`: Toggle mock/real API
- `NEXT_PUBLIC_API_BASE_URL`: Backend endpoint

#### Code Quality Tools

- TypeScript: Compile-time type safety
- ESLint: Code style consistency
- Vitest: Fast unit testing

## Security Considerations

### Current

- Input validation (Zod prevents injection)
- CORS enabled on API server
- No sensitive data in client bundle

### Production Requirements

- Add CSRF protection
- Implement rate limiting
- Sanitize HTML in user-generated content
- Add authentication/authorization
- Secure API keys in environment variables
- Content Security Policy headers

## Monitoring & Observability

### Recommended for Production

- Error tracking (Sentry)
- Analytics (Vercel Analytics / Google Analytics)
- Performance monitoring (Web Vitals)
- API monitoring (response times, error rates)
- Logging strategy (structured logs)

## Trade-offs & Technical Debt

### Known Limitations

1. **Difficulty Case Mismatch**: Frontend uses "Beginner", API uses "beginner"
   - Impact: Minor, works but inconsistent
   - Fix: Normalize to lowercase everywhere
2. **No Pagination**: All courses loaded at once
   - Impact: Low for <100 courses, problematic at scale
   - Fix: Add limit/offset to API and infinite scroll
3. **No Real-time Updates**: Static data fetch
   - Impact: Multiple users won't see each other's changes
   - Fix: WebSocket or polling for real-time sync
4. **Mock Data Mutates**: In-memory array modified during tests
   - Impact: Test isolation issues
   - Fix: Deep clone mock data per test

### Intentional Choices

- No Redux: Hooks sufficient for current complexity
- No UI library: Custom components for design flexibility
- Express (not Fastify): Simpler setup, adequate performance
- No database: Mock mode for rapid development

## Maintainability Features

### Code Organization

- Clear folder structure
- Consistent naming conventions
- Type definitions co-located with usage
- Comments for non-obvious decisions

### Documentation

- README: Setup and usage
- ARCHITECTURE.md: Design rationale (this file)
- Inline comments: Complex logic explained
- API documentation: Request/response formats

### Refactoring Safety

- TypeScript catches interface changes
- Tests validate behavior
- Centralized validation prevents drift
- Type imports enforce contracts

## Conclusion

This architecture balances **rapid development** with **production readiness**. The codebase is:

- ✅ Maintainable: Clear structure, typed, tested
- ✅ Scalable: Ready for database, auth, pagination
- ✅ Performant: Optimized loading, efficient rendering
- ✅ User-friendly: Error handling, loading states, dark mode
- ✅ Developer-friendly: Quick setup, mock mode, documentation

**Next Steps for Production:**

1. Add authentication (NextAuth.js)
2. Integrate real database (Prisma + PostgreSQL)
3. Implement pagination
4. Add E2E tests
5. Set up CI/CD pipeline
6. Add monitoring/logging
