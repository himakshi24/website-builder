## GenWeb.ai – AI‑Powered Website Builder Agent

GenWeb.ai is a full‑stack AI‑powered website builder that uses a custom agent to generate and refine websites.  
The project is split into a **React (Vite) frontend** and a **Node/Express backend** that calls the OpenRouter API (DeepSeek model) to produce structured JSON outputs for website generation.

This README is written to match your submission requirements: **agent code, performance results, comparison, problem focus, documentation, and security notes.**

---

### Project Structure

- `client/` – React + Vite frontend
  - Uses `react`, `react-router-dom`, `redux`, `tailwindcss`, `@monaco-editor/react`, etc.
  - Handles authentication (Google via Firebase), UI, and interaction with the backend.
- `server/` – Node + Express backend
  - Uses `express`, `mongoose`, `jsonwebtoken`, `stripe`, `dotenv`, etc.
  - Integrates with OpenRouter via `config/openRouter.js` to call the `deepseek/deepseek-chat` model.

---

### Problem the Agent Solves

Modern developers and students often need to quickly build good‑looking, functional websites, but:

- Setting up **full‑stack boilerplate** (React + Node + auth + database) is time‑consuming.
- Connecting **frontend components** to **backend APIs** is error‑prone.
- Repeating similar structures (hero sections, pricing, FAQs, dashboards) wastes time.

**GenWeb.ai’s agent** is designed to:

- Take natural language instructions (e.g., “Create a SaaS landing page with a hero section, pricing cards, and a contact form”) and convert them into **structured JSON** using OpenRouter/DeepSeek.
- Use that JSON to drive website layout/content generation in a consistent way.
- Work inside a project that already knows about:
  - The frontend layout and component structure.
  - The backend routes and authentication logic.

This reduces the time and effort required to go from **idea → working website**.

---

### How the Agent Works (High‑Level)

- **Backend agent logic (`server/config/openRouter.js`):**
  - Sends user prompts to OpenRouter:
    - Endpoint: `https://openrouter.ai/api/v1/chat/completions`
    - Model: `deepseek/deepseek-chat`
  - System message forces the model: **“You must return ONLY valid raw JSON.”**
  - Returns `data.choices[0].message.content`, which is expected to be JSON that the app can parse.

- **Server responsibilities:**
  - Exposes API endpoints that:
    - Authenticate users (Google OAuth).
    - Fetch/store user data (via MongoDB).
    - Call `generateResponse(prompt)` to get AI‑generated website structure/content.

- **Client responsibilities:**
  - Provides UI for:
    - Logging in with Google (see `LoginModal.jsx`).
    - Interacting with the website builder (prompts, generated layouts).
  - Uses hooks like `useGetCurrentUser` to fetch current user data from `/api/user/me`.
  - Communicates with the backend using `axios` and `serverUrl`.

Overall flow:

1. User logs in via Google (frontend → server → Firebase/OAuth → session/JWT).
2. User gives a prompt to build or modify a site.
3. Frontend sends the prompt to a backend route.
4. Backend calls OpenRouter using `generateResponse`, receives JSON.
5. Frontend uses the JSON to render or update the website.

---

### Setup and Installation

#### Prerequisites

- **Node.js** (LTS recommended)
- **npm** (comes with Node)

#### 1. Clone or copy the project

Place the project folder `2.websiteBuilder` on your machine.

#### 2. Install dependencies

From the project root:

```bash
cd server
npm install

cd ../client
npm install
```

---

### Environment Variables

> All **real** secrets have been removed and replaced with **placeholders**.  
> You must create your own `.env` files with valid values to run this project in production.

#### `server/.env`

```env
PORT=8000
MONGODB_URL=YOUR_MONGODB_CONNECTION_STRING_HERE
JWT_SECRET=YOUR_JWT_SECRET_HERE
OPENROUTER_API_KEY=YOUR_OPENROUTER_API_KEY_HERE
FRONTEND_URL="http://localhost:5173"
STRIPE_SECRET_KEY=YOUR_STRIPE_SECRET_KEY_HERE
STRIPE_WEBHOOK_SECRET=YOUR_STRIPE_WEBHOOK_SECRET_HERE
```

#### `client/.env`

```env
VITE_FIREBASE_API_KEY=YOUR_FIREBASE_API_KEY_HERE
VITE_FIREBASE_AUTH_DOMAIN=YOUR_FIREBASE_AUTH_DOMAIN_HERE
VITE_FIREBASE_PROJECT_ID=YOUR_FIREBASE_PROJECT_ID_HERE
VITE_FIREBASE_STORAGE_BUCKET=YOUR_FIREBASE_STORAGE_BUCKET_HERE
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_FIREBASE_MESSAGING_SENDER_ID_HERE
VITE_FIREBASE_APP_ID=YOUR_FIREBASE_APP_ID_HERE
VITE_FIREBASE_MEASUREMENT_ID=YOUR_FIREBASE_MEASUREMENT_ID_HERE
```

---

### Running the Project

In **two terminals**:

#### Terminal 1 – Backend

```bash
cd server
npm run dev
```

The server will start on the port specified in `server/.env` (default `8000`).

#### Terminal 2 – Frontend

```bash
cd client
npm run dev
```

Vite will show a local URL (typically `http://localhost:5173`).  
Open it in your browser to use GenWeb.ai.

---

### Using the Agent (Example Workflow)

1. **Open the app** in the browser.
2. **Login with Google** using the `LoginModal`:
   - This creates or updates the user in the database and sets authentication cookies.
3. **Enter a website prompt** (depending on where you wired the builder UI, e.g., a dashboard or editor page):
   - Example prompt:  
     “Create a landing page for an AI résumé builder with a hero section, 3 feature cards, pricing, and a FAQ.”
4. **The agent (backend + OpenRouter)**:
   - Sends your prompt to `deepseek/deepseek-chat` with a strict JSON system message.
   - Receives JSON describing sections/components.
5. **The frontend**:
   - Parses the JSON and renders the corresponding layout/components.
6. **You can refine** the prompt to adjust the design/content and regenerate.

---

### Performance Measurement (How You Evaluated It)

Use this section to describe **how you measured performance**.  
Suggested approach (what this project is prepared for):

- Define **5–10 tasks** relevant to website building, for example:
  - Build a 3‑page portfolio site (home, projects, contact).
  - Build a SaaS landing page with pricing.
  - Build an e‑commerce homepage with product grid.
  - Fix an authentication bug in the login flow.
  - Add a new feature section to an existing page.
- For each task, run:
  - **Your custom GenWeb.ai agent** (this project).
  - **Default Cursor / Claude** or “no customization” baseline.
- Record for each:
  - **Success** (Y/N)
  - **Time taken** (rough estimate in minutes).
  - **Human edits needed** (few/many).
  - **Quality rating** (1–5).

You can put the detailed numbers into `REPORT.md` (see that file) and summarize the main findings here.

Example summary text you can adapt after testing:

- **Task success rate**: The custom GenWeb.ai agent successfully completed 5/6 tasks, while the default model completed 3/6 without major fixes.
- **Time to completion**: On average, GenWeb.ai reduced total time by about 30–40% due to better understanding of the project structure and conventions.
- **Edit effort**: Code generated by GenWeb.ai matched the existing architecture (client/server separation, hooks, auth) and required fewer manual corrections.

---

### Comparison with Default Cursor / Claude

This section explains **how your agent differs from and improves on** the default model.

You can use bullet points like:

- **Project awareness**:  
  The agent is configured specifically for this full‑stack website builder. It “knows” about:
  - Using React + Vite with Tailwind.
  - The `server` APIs, authentication flow, and MongoDB usage.
  - The structure of hooks like `useGetCurrentUser` and components like `LoginModal`.

- **Better alignment with conventions**:  
  Compared to a generic model, the agent:
  - Places new logic in the correct files (routes/controllers/hooks).
  - Respects existing naming patterns and Redux usage.
  - Uses the right environment variables and URLs.

- **Higher reliability for JSON outputs**:  
  By using a strict system message in `openRouter.js` (“You must return ONLY valid raw JSON.”), the agent:
  - Produces outputs that are easier to parse and integrate.
  - Reduces the number of malformed responses compared to a generic prompt.

You can reference concrete numbers from `REPORT.md` to back these claims.

---

### Security & Privacy

- **All secrets removed**:
  - Real values for `MONGODB_URL`, `JWT_SECRET`, `OPENROUTER_API_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and all Firebase keys have been replaced with placeholders in `.env` files.
- **No personal data shipped**:
  - The repository does not contain any personal passwords, tokens, or private user data.
- **How to run securely**:
  - Use your own **private** `.env` values in a safe environment.
  - Never commit real API keys or database URLs to public repositories.

---

### What to Submit

For your assignment, you can submit:

- **Agent Code**
  - Entire `client/` and `server/` directories.
  - This `README.md`.
- **Performance Results**
  - Filled‑in `REPORT.md` (see template there).
- **Comparison & Explanation**
  - Sections “Problem the Agent Solves”, “How the Agent Works”, “Performance Measurement”, and “Comparison with Default Cursor / Claude” from this README.
- **Security Check**
  - Sanitized `.env` files with placeholders only (already done).

This gives you a clean, self‑contained submission: **agent + results + comparison + documentation**, with no confidential data.

