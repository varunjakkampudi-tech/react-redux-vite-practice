# React Redux Practice App

A small React and Vite playground for comparing local state, Context, and Redux Toolkit. The counter is the main exercise; the API and login panels demonstrate integration patterns and are not production features.

## Run it locally

Use Node.js 22.13+ on the 22.x line, or Node.js 24+, with npm. The committed lockfile pins the dependency versions.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Start with **Increment** and **decrement**: the Context and Redux counters start at 100 and 0, respectively, and both change by the same amount. **Memoized Value** is twice the Context count. You do not need a backend to try the counters.

| Command | Purpose |
| --- | --- |
| `npm run build` | Create the production bundle in `dist/`. |
| `npm run preview` | Serve the built bundle locally. Run the build first. |
| `npm run lint` | Check the source with ESLint. |
| `npm test` | Exercise the configured Redux store and counter actions. |

## How state flows

```mermaid
flowchart LR
    Click["Counter button"] --> Context["Context update"]
    Click --> Dispatch["Redux action"]
    Dispatch --> Slice["Counter slice"]
    Slice --> Selector["Redux selector"]
    Context --> Local["Context readout and memoized value"]
    Selector --> Redux["Redux readout"]
```

- [App entry](src/main.jsx) mounts [App](src/App.jsx), which installs the Redux provider and wraps the counter in its Context provider.
- [Counter](src/components/counter/counter.jsx) shows the two readouts, a reducer exercise, refs, and memoization. The expensive loops are deliberate teaching examples, not performance guidance.
- [Context provider](src/context/CounterProvider.jsx), [Redux store](src/store/counterstore.jsx), and [Redux slice](src/store/counterSlice.js) are the best starting points for comparing the two state models.

## API demos and limits

**Fetch API Data** requests sample todo records from JSONPlaceholder. The app needs internet access for that demo; the counter itself is local. Compare the effect in the counter with [the custom hook](src/hooks/useFetchdata.jsx) and [the fetch helper](src/services/fetchData.jsx).

The [login example](src/components/login/login.jsx) expects a separate server at `http://localhost:8000` providing `POST /auth` and `GET /profile`. This repository does not ship that server. The example stores the returned token in browser storage and writes it to the developer console. Use only throwaway credentials and test tokens; do not deploy this as an authentication flow.
