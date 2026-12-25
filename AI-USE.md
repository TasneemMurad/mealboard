# AI Use Declaration
 
We built the **CookShelf** project ourselves through our own architecture, implementation, debugging, testing, and collaboration. Generative AI was used only selectively as a supporting assistant for targeted guidance, edge-case checks, CSS/layout troubleshooting, deployment verification, and documentation drafting. Both team members reviewed every change, tested the application across desktop and mobile viewports, and can explain, maintain, and modify all submitted code. No credentials or personal information were shared in any prompts.
 
## Summary of AI Assistance — Milestone 1
 
| Team Member / Tool | What It Helped With | Files / Features |
|--------------------|----------------------|------------------|
| Tasneem (Claude) | Final UI polish on auth pages: added a back arrow, removed duplicate sign-in/register links on success states, and cleaned up accessibility labels | `LoginPage.jsx`, `RegisterPage.jsx`, `App.css` |
| Tasneem (Claude) | Created a basic placeholder page for Forgot Password so the link leads to a valid route instead of a dead end | `ForgotPasswordPage.jsx`, `App.jsx`, `App.css` |
| Tasneem (Claude) | Helped structure and proofread parts of the project documentation | `README.md`, `AI-USE.md` |
| Sawsan (Gemini) | Explored warm caramel and sand color variations, generated shadow/transition snippets, and helped organize `App.css` by flagging duplicate rules | `App.css` |
| Sawsan (Gemini) | Fixed mobile header wrapping using Flexbox and media queries (`768px` and `480px`) to align the hamburger menu and search bar | `Header.jsx`, `App.css` |
| Sawsan (Gemini) | Brainstormed layout options and card/heading spacing for the Home and About pages before customizing the final design | `HomePage.jsx`, `AboutPage.jsx` |
| Sawsan (Gemini) | Reviewed components for edge cases and added UX touches like closing modals/popovers with `Escape` or outside clicks and resetting scroll on route changes | `FilterControls.jsx`, `RecipeBrief.jsx`, `App.jsx` |
 
## Summary of AI Assistance — Milestone 2
 
| Team Member / Tool | What It Helped With | Files / Features |
|--------------------|----------------------|------------------|
| Tasneem (Claude / Gemini) | Guided auth/session setup (`bcryptjs`, `express-session`, `connect-mongo`, `requireAuth`), `AuthContext` wiring, `MongoStore` import fix, and Render environment/CORS checks | `server/models/User.js`, `server/routes/auth.js`, `server/middleware/requireAuth.js`, `server/index.js`, `AuthContext.jsx`, `LoginPage.jsx`, `RegisterPage.jsx`, `Header.jsx` |
| Sawsan (Gemini) | Provided targeted review/debugging guidance for REST CRUD routes, Mongoose queries, and frontend `fetch` integration | `server/routes/*`, `server/models/*`, `App.jsx`, `RecipeBrief.jsx` |
| Sawsan (Gemini) | Checked edge cases in the `isOwner` UI guard to avoid `undefined` ID comparisons | `RecipeBrief.jsx` |
| Sawsan (Gemini) | Assisted with drafting layout/styling ideas for the 404 page and delete confirmation modal to fit the existing design system | `NotFoundPage.jsx`, `RecipeBrief.jsx`, `App.css` |
| Sawsan (Gemini) | Suggested CSS section organization and mobile modal scrolling/clipping fixes (`dvh`, `overflow-y: auto`, `768px` padding) | `App.css` |
| Sawsan (Gemini) | Provided verification guidance for Atlas cleanup/access, Render checks, and submission documentation | Deployment & Docs (`README.md`, `AI-USE.md`) |
 
Minor autocomplete, quick syntax checks, and basic wording tweaks are not itemized separately.