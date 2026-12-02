# Frontend Architecture Rules

## Next.js Standards
- Use App Router (not Pages Router).
- Server Components by default; Client Components ('use client') only when necessary.
- Implement loading.tsx and error.tsx for all routes.
- Use 
ext/image for all images; enable emotePatterns for external images.

## State Management
- Use Zustand for client state (lightweight, TypeScript-friendly).
- Use TanStack Query for server state (caching, synchronization, pagination).
- Use React Hook Form + Zod for form handling and validation.
- Avoid Redux unless absolutely necessary for complex global state.

## TypeScript Standards
- Strict mode enabled; no ny types without explicit justification.
- Use zod schemas for runtime validation; infer types from schemas.
- Use path aliases (@/components, @/lib) for clean imports.

## Performance
- Implement dynamic imports (
ext/dynamic) for heavy components (charts, editors).
- Bundle size budget: <200KB initial load (gzipped).
- Use React.memo for expensive components; useMemo/useCallback for expensive calculations.
- Implement virtualization (eact-window) for lists > 100 items.

## Styling
- Use Tailwind CSS utility classes; avoid inline styles.
- Use clsx or 	ailwind-merge for conditional classes.
- Implement dark mode with 
ext-themes or Tailwind dark mode.
