import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (event) => {
        event.preventDefault();

        setError("");

        if (!username.trim() || !password) {
            setError("Username and password are required.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch("/api/v1/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: username.trim(),
                    password,
                }),
            });

            if (!response.ok) {
                throw new Error("Login failed");
            }

            const result = await response.json();

            /*
             * Expected:
             *
             * {
             *   token: "...",
             *   role: "ROLE_ADMIN",
             *   userId: 123
             * }
             */

            if (!result.token || !result.role) {
                throw new Error("Invalid login response");
            }

            localStorage.setItem("jwt", result.token);
            localStorage.setItem("role", result.role);
            localStorage.setItem("userId", String(result.userId));
            localStorage.setItem("accountId", String(result.accountId));

            // Redirect based on role.
            switch (result.role) {
                case "ROLE_ADMIN":
                    navigate("/accounts", { replace: true });
                    break;

                case "ROLE_EMPLOYEE":
                    navigate(`/employees/${result.userId}`, { replace: true });
                    break;

                default:
                    throw new Error("Unknown role");
            }
        } catch (err) {
            setError("Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* Top-right error message */}
            {error && (
                <div className="login-error">
                    {error}
                </div>
            )}

            <div className="login-card">
                <h1>Login</h1>

                <form onSubmit={handleLogin}>

                    <div className="form-group">
                        <label htmlFor="username">
                            Username
                        </label>

                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(event) =>
                                setUsername(event.target.value)
                            }
                            autoComplete="username"
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            autoComplete="current-password"
                            disabled={loading}
                        />
                    </div>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>
            </div>
        </div>
    );
}

export default Login;