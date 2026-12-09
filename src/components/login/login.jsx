import { useState } from "react";
import { requestDemoProfile, requestDemoSession } from "../../services/demoAuth";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [token, setToken] = useState("");
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState("");

    async function handleLogin(event) {
        event.preventDefault();
        if (busy) return;
        setBusy(true);
        setToken("");
        setStatus("Contacting the demo server...");
        try {
            setToken(await requestDemoSession(email, password));
            setStatus("Demo sign-in succeeded.");
        } catch {
            setStatus("Demo sign-in failed. Check the local demo server and try again.");
        } finally {
            setPassword("");
            setBusy(false);
        }
    }

    async function getProfile() {
        if (!token || busy) return;
        setBusy(true);
        setStatus("Requesting the demo profile...");
        try {
            await requestDemoProfile(token);
            setStatus("Demo profile request succeeded.");
        } catch {
            setStatus("Demo profile request failed. Check the local demo server.");
        } finally {
            setBusy(false);
        }
    }

    return (
        <section aria-labelledby="demo-login-heading">
            <h2 id="demo-login-heading">Demo Login</h2>
            <p>Use throwaway credentials with the separate local demo server. Reloading clears the demo session.</p>
            <form onSubmit={handleLogin}>
                <label>
                    Email{" "}
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </label>
                <label>
                    Password{" "}
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </label>
                <button type="submit" disabled={busy}>Login</button>
                <button type="button" onClick={getProfile} disabled={busy || !token}>Get Profile</button>
            </form>
            <p role="status">{status}</p>
        </section>
    );
}
