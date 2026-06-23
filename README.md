# node-port-listen-envvar 🔴

Minimal **Express** server with `app.listen(process.env.PORT)` — a **non-literal**
port. There is **no `.env`**, no `EXPOSE`, no `docker-compose.yml`.

## Expected on deploy
**The source regex looks for a numeric literal in `app.listen(...)` and finds
none (`process.env.PORT` is a reference, not a number) → it falls through to the
`.env` chain (empty here) → then to the AI fallback (Express default `3000`).**

Verify what the inference does with a non-literal `process.env.PORT`:
- If the platform injects a `PORT`, the app binds it but inference may still
  have guessed 3000 (mismatch risk).
- With no `PORT` injected, `app.listen(undefined)` binds a random free port,
  while inference assumes 3000 → wrong port.

This is the GAP under test — do not add a literal fallback (that would defeat
the test).

## Run
```bash
npm install
PORT=7777 npm start    # binds 7777; without PORT it binds a random port
```
