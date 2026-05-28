# Road Safety Hackathon - Two-Role Auth + Dual Dashboards

## Planned implementation steps
1. Add real App Router pages for both roles under `/driver/*` and `/government/*`.
2. Ensure each role page renders only role-specific UI components (no cross visibility).
3. Update navigation components (TopNavbar, Sidebar, MobileBottomNav) to route via Next.js links/push to the new pages.
4. Keep shared AI intelligence synchronization (DemoProvider) across both role dashboards.
5. Verify navigation + all buttons/charts/tabs inside each page are clickable and update the UI.
6. Run `npm run lint` and fix any new build/runtime issues introduced by routing changes.

