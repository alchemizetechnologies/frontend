# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## AI onboarding assistant

The assistant sends chat messages through the local Node API. Gemini is the default provider for free-tier testing; keep its key on the server.

1. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey).
2. The Node API loads `src/.env` and `D:\hub\backend\.env`. Keep `AI_PROVIDER`, `GEMINI_API_KEY`, and `GEMINI_MODEL=gemini-3.5-flash-lite` in either file. Do not put API keys in `VITE_*` variables or commit them.
3. In one terminal run `npm run api`.
4. In another terminal run `npm run dev`.

The Gemini 3.5 Flash-Lite model currently has a free tier with quotas; access may vary by account or region. Google says free-tier content may be used to improve its products, so avoid sending sensitive data. Details: [Gemini API pricing](https://aistudio.google.com/docs/models/gemini-3.5-flash-lite#pricing). OpenAI remains available by setting `AI_PROVIDER=openai`, `OPENAI_API_KEY`, and optionally `OPENAI_MODEL`. The assistant can answer questions, but external actions such as connecting integrations still need their own secure implementations.

### Image generation

The workspace chat's **Generate image** action uses Stability AI's Stable Diffusion 3.5 Flash model. Create a key at [Stability AI API keys](https://platform.stability.ai/dashboard/api-keys) and add `STABILITY_API_KEY` to `src/.env`. Each successful generation costs 2.5 Stability credits; new accounts currently receive 25 free credits, subject to account eligibility and remaining balance. The app does not purchase or refill credits. When credits run out, generation returns an error. See [Stability AI pricing](https://docs.stability.ai/pricing).

### Authentication

Authentication uses the Python API and PostgreSQL. The API creates its `users` and `auth_sessions` tables on startup, stores email/password accounts with PBKDF2 password hashes, and uses an HttpOnly session cookie. Google sign-in tokens are verified by the backend before an account is created or signed in.

1. Install PostgreSQL and create a database named `alchemize`.
2. In `D:\hub\backend`, copy `.env.example` to `.env`, set `DATABASE_URL`, and set `GOOGLE_CLIENT_ID` if using Google sign-in. Keep `COOKIE_SECURE=false` for local HTTP development; set it to `true` behind HTTPS in production.
3. Install and start the Python backend from `D:\hub\backend`:

   ```powershell
   python -m venv .venv
   .venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```

4. If using Google sign-in, set the same OAuth web client ID as `VITE_GOOGLE_CLIENT_ID` in `src/.env` and `GOOGLE_CLIENT_ID` in the backend `.env`. Add the frontend's local and production origins to the Google OAuth client.
5. In separate terminals, run `npm run api` and `npm run dev` from the frontend project. Vite proxies `/api/auth` to Python and the remaining `/api` endpoints to the existing Node AI API.

Email signup requires a password of at least 8 characters. Signup, login, Google sign-in, onboarding profile saves, logout, and account deletion are handled by the Python API. The browser only keeps a non-sensitive profile cache; passwords and session tokens are not stored in local storage.
