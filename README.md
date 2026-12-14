# React State Lab: Context vs. Redux Toolkit

Compare Context, a local React reducer, and Redux Toolkit by stepping through the same counter interaction in a React + Vite app. Then trace a retryable read request and a deliberately local-only login example. This is a learning lab, not a production service.

## Run it locally

Use Node.js 22.13+ on the 22.x line, or Node.js 24+, with npm. The committed lockfile pins the dependency versions.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Start with **Increment** and **decrement**: the Context counter starts at 100; the local reducer and Redux each start at zero. All three change by the same amount. **Memoized Value** is twice the Context count. You do not need a backend to try the counters.

| Command | Purpose |
| --- | --- |
| `npm run build` | Create the production bundle in `dist/`. |
| `npm run preview` | Serve the built bundle locally. Run the build first. |
| `npm run lint` | Check the source with ESLint. |
| `npm test` | Exercise the local reducer, Redux store, todo fetch and demo session contracts. |

## Try the state exercise

| Action | Context counter | Local reducer counter | Redux counter | Memoized value |
| --- | ---: | ---: | ---: | ---: |
| Open or reload | 100 | 0 | 0 | 200 |
| Select **Increment** once | 101 | 1 | 1 | 202 |
| Select **decrement** once | 100 | 0 | 0 | 200 |

Each button updates Context and sends the same direction to the local reducer and Redux. The matching changes come from the shared button handler, not from any state being copied. The local reducer belongs to the counter component; the Context state belongs to its provider and Redux state belongs to the store. The memoized readout is derived only from Context.

![Local counter exercise after one increment: Context 101, Redux 1, memoized value 202.](docs/counter-exercise.png)

Earlier local Vite capture before the local reducer readout was added, using a deterministic todo fixture; not a deployed app or live API result.

## How state flows

```mermaid
flowchart LR
    Click["Counter button"] --> Context["Context update"]
    Click --> Reducer["Local reducer action"]
    Reducer --> Component["Local reducer readout"]
    Click --> Dispatch["Redux action"]
    Dispatch --> Slice["Counter slice"]
    Slice --> Selector["Redux selector"]
    Context --> Local["Context readout and memoized value"]
    Selector --> Redux["Redux readout"]
```

- [App entry](src/main.jsx) mounts [App](src/App.jsx), which installs the Redux provider and wraps the counter in its Context provider.
- [Counter](src/components/counter/counter.jsx) shows all three independently owned counts, refs, and memoization. The expensive loop in the memoized value is deliberate, not performance guidance. **Run Callback** shows the Context count from the last click. Increment or decrement, then run it again to see the latest count. `useCallback` caches the function reference between renders while the count is unchanged; each click still runs the function.
- [Context provider](src/context/CounterProvider.jsx), [Redux store](src/store/counterstore.js), and [Redux slice](src/store/counterSlice.js) are the best starting points for comparing the two state models.
- Entered form values and todo request state stay inside their components or hook. They are not routed through the Redux counter slice.

## API demos and limits

The app loads the first JSONPlaceholder todo on open. **Fetch API Data** advances to the next record; **Reload current todo** starts a new request for the same record, including after a failure. A request that takes more than 10 seconds is canceled. Changing the selection or reloading cancels the previous request and starts a fresh deadline. The reload button stays mounted so keyboard focus stays on it while the status changes. The error region is present before the request settles; text is inserted into the existing alert on failure, rather than mounting an already-filled alert. This panel needs internet access, but the counters still work offline. The [custom hook](src/hooks/useFetchdata.jsx) manages request state; the [fetch helper](src/services/fetchData.js) checks the response and rejects a record whose ID does not match the selection. The result announces Complete or Incomplete only when the response supplies a boolean completion field.

The [login example](src/components/login/login.jsx) expects a separate server at `http://localhost:8000` providing `POST /auth` and `GET /profile`. This repository does not ship that server. The example keeps its token in page memory only and never prints the token or raw profile. Reloading clears the session; offline and rejected requests display generic feedback. Use only throwaway credentials and test tokens; do not deploy this as an authentication flow.


## Verify changes

[CI](.github/workflows/ci.yml) installs the lockfile with Node 22.13.0, runs the tests and lint, and builds the Vite bundle. The tests run without live API credentials:

| Test | Contract |
| --- | --- |
| [Counter status](src/components/counter/counter-status.test.js) | Server-rendered loading markup includes the existing empty error region. |
| [Local reducer](src/components/counter/localCounterReducer.test.js) | Both directions and unknown actions retain independent local state semantics. |
| [Counter store](src/store/counterstore.test.js) | Actions update the slice from its initial state. |
| [Todo request](src/services/fetchData.test.js) | Requests validate data and handle failures and forward the abort signal. |
| [Demo session](src/services/demoAuth.test.js) | The local adapter requires a nonempty session token and does not return the raw profile. |

For a browser smoke check, block `jsonplaceholder.typicode.com` and reload. The todo panel should report failure and keep **Reload current todo** available. The counter exercise should still work. Unblock the host, focus the reload button, and press Enter: the same todo loads again without advancing the ID, and focus stays on the button through loading and success.
