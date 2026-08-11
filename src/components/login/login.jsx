import { useState } from "react";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        const response = await fetch("http://localhost:8000/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        const data = await response.json();

        if (data.token) {
            localStorage.setItem("token", data.token);
            console.log("Login success, token saved:", data.token);
        } else {
            console.log("Login failed:", data);
        }
    };

    const getProfile = async () => {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:8000/profile", {
            headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        console.log("Profile response:", data);
    };

    return (
        <div>
            <h1>Login</h1>
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={handleLogin}>Login</button>
            <button onClick={getProfile}>Get Profile</button>
        </div>
    );
};

export default Login;
