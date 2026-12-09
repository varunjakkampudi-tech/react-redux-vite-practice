const DEMO_API = "http://localhost:8000";

export async function requestDemoSession(email, password, request = fetch) {
    const response = await request(DEMO_API + "/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        cache: "no-store",
    });
    if (!response.ok) throw new Error("Demo sign-in was rejected");

    const { token } = (await response.json()) ?? {};
    if (typeof token !== "string" || token.trim() === "") {
        throw new Error("Demo server did not return a session");
    }
    return token;
}

export async function requestDemoProfile(token, request = fetch) {
    if (typeof token !== "string" || token.trim() === "") {
        throw new Error("No demo session");
    }
    const response = await request(DEMO_API + "/profile", {
        headers: { Authorization: "Bearer " + token },
        cache: "no-store",
    });
    if (!response.ok) throw new Error("Demo profile request was rejected");
    // Parse the demo response to exercise its contract, but do not log or display it.
    await response.json();
}
