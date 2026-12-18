# The Vibe Check

A joke party quiz for friends. It is **100% unserious, 0% scientific**, and does not measure anyone's identity.

Friends can open a shared URL on a phone or computer. Choose solo play or pass one phone around in party mode. There is no account, no database, and no app install.

## Important files

| File | What it is for |
| --- | --- |
| `lib/questions.ts` | All quiz questions, A/B/C/D answers, and **hidden score adjustments**. Edit this file to change the quiz. |
| `lib/scoring-config.ts` | Starting score (0) and the 0-100 limits. |
| `lib/results.ts` | Result messages and score ranges. |
| `lib/scoring.ts` | Server-only math that turns answers into a percentage. |
| `app/api/calculate/route.ts` | The server endpoint the browser calls. It never trusts a score from the client. |
| `app/api/questions/route.ts` | Public question text without secret weights. |
| `components/screens/` | Welcome, profile, quiz, and results screens. |
| `lib/brand.ts` | App name, taglines, and button labels. |
| `components/screens/PartyScoreboard.tsx` | Local party scores for the current device. |

Scoring weights live in server-only files. They are not sent to the browser.

## Run locally

You need Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful commands:

```bash
npm test          # scoring and result tests
npx tsc --noEmit  # TypeScript check
npm run build     # production build
npm start         # run the production build
```

## Test the scoring system

1. Run `npm test`.
2. Take the quiz locally and finish it. The percentage comes from `/api/calculate`.
3. In DevTools, open Network and inspect the `calculate` response. It contains `score`, `title`, `message`, `supportingLine`, and `triggerReveal` only. It does not expose `scoreAdjustment`.

## Edit questions

Open `lib/questions.ts`.

- Change wording by editing `text` on a question or option.
- Change a hidden score by editing `scoreAdjustment` (negative numbers are allowed).
- Add a question by copying an existing object in the `QUESTIONS` array. Use a new `id` and four options labeled A-D.
- Remove a question by deleting its object.
- Reorder questions by moving objects in the array.
- The number of questions is simply the length of that array.

Save the file, then refresh locally or redeploy.

## Change result messages

Edit `lib/results.ts`. Ranges are checked from highest score to lowest:

- above 95%
- 50% to 95%
- 40% to below 50%
- 30% to below 40%
- 20% to below 30%
- 10% to below 20%
- 5% to below 10%
- below 5%

## Privacy

The quiz does not use a database. Nicknames, optional joke answers, and party scores stay in temporary browser session storage on the current device and are discarded when you reset. The app does not ask for age or nationality. There is no analytics or tracking.

## Deploy with GitHub and Vercel

1. Create a GitHub repository (do **not** initialize it with a README if the project already has files).
2. In this folder:

```bash
git init
git add .
git commit -m "Add The Gay-o-Meter"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

3. Go to [https://vercel.com](https://vercel.com), sign in, and click **Add New… → Project**.
4. Import the GitHub repository.
5. Leave the defaults (Next.js). No database URL is needed.
6. Click **Deploy**.
7. Share the URL Vercel gives you.

After you change questions, commit, push, and Vercel will redeploy automatically.

```bash
git add lib/questions.ts
git commit -m "Update quiz questions"
git push
```
