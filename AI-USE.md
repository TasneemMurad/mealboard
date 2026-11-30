# AI Use Declaration

We built the **CookShelf** project ourselves and used generative AI selectively to speed up specific UI polish, layout troubleshooting, small helper features, and documentation. Both team members reviewed every change, tested the app across desktop and mobile viewports, and can explain and modify all submitted code. No credentials or personal information were shared in any prompts.

## Summary of AI Assistance

| Team Member / Tool | What It Helped With | Files / Features |
|--------------------|----------------------|------------------|
| Tasneem (Claude) | Final UI polish on auth pages: added a back arrow, removed duplicate sign-in/register links on success states, and cleaned up accessibility labels | `LoginPage.jsx`, `RegisterPage.jsx`, `App.css` |
| Tasneem (Claude) | Created a basic placeholder page for Forgot Password so the link leads to a valid route instead of a dead end | `ForgotPasswordPage.jsx`, `App.jsx`, `App.css` |
| Tasneem (Claude) | Helped structure and proofread parts of the project documentation | `README.md`, `AI-USE.md` |
| Sawsan (Gemini) | Explored warm caramel and sand color variations, generated shadow/transition snippets, and helped organize `App.css` by flagging duplicate rules | `App.css` |
| Sawsan (Gemini) | Fixed mobile header wrapping using Flexbox and media queries (`768px` and `480px`) to align the hamburger menu and search bar | `Header.jsx`, `App.css` |
| Sawsan (Gemini) | Brainstormed layout options and card/heading spacing for the Home and About pages before customizing the final design | `HomePage.jsx`, `AboutPage.jsx` |
| Sawsan (Gemini) | Reviewed components for edge cases and added UX touches like closing modals/popovers with `Escape` or outside clicks and resetting scroll on route changes | `FilterControls.jsx`, `RecipeBrief.jsx`, `App.jsx` |

Minor autocomplete, quick syntax checks, and basic wording tweaks are not itemized separately.