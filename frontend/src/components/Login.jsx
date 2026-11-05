import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import style from './css/login.module.css'

function Login() {
  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('admin')
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()
  const idLabel = role === 'student' ? 'Student ID' : 'Staff ID'

  function handleUserIdChange(event) {
    setUserId(event.target.value)
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value)
  }

  function handleRoleChange(event) {
    setRole(event.target.value)
  }

  const handleLogin = async (event) => {
    event.preventDefault();

    setError("");

    if (!userId.trim() || !password) {
      setError("UserId and password are required.");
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
          username: userId.trim(),
          password,
        }),
      });

      if (!response.ok) {
        throw new Error("Login failed");
      }

      let result = await response.json();

      if (!result.token || !result.role) {
        throw new Error("Invalid login response");
      }

      localStorage.setItem("jwt", result.token);
      localStorage.setItem("role", result.role);
      localStorage.setItem("userId", String(result.userId));
      localStorage.setItem("accountId", String(result.accountId));

      console.log("Routing Now");

      // Redirect based on role.
      switch (result.role) {
        case "ROLE_ADMIN":
          console.log("Routing To Admin");
          navigate("/adminDashboard", { replace: true });
          break;

        case "ROLE_STAFF":
          navigate("/staffDashboard", { replace: true });
          break;

        case "ROLE_STUDENT":
          navigate("/simpleDashboard", { replace: true });
          break;

        case "ROLE_FACULTY":
          navigate("/simpleDashboard", { replace: true });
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
    <main className={style.page}>
      <section className={style.loginCard}>
        <div className={style.brandMark} aria-hidden="true">
          S
        </div>
        <p className={style.eyebrow}>WELCOME BACK</p>
        <h1 className={style.title}>Sign in to your account</h1>
        <p className={style.subtitle}>
          Enter your details to continue to your workspace.
        </p>

        <div className={style.demoNotice} role="note">
          Frontend demo only. Authentication is not connected.
        </div>

        <form className={style.form} onSubmit={handleLogin}>
          <div className={style.field}>
            <label htmlFor="userId">{idLabel}</label>
            <input
              autoComplete="username"
              id="userId"
              name="userId"
              onChange={handleUserIdChange}
              placeholder={`Enter your ${idLabel.toLowerCase()}`}
              required
              type="text"
              value={userId}
            />
          </div>

          <div className={style.field}>
            <label htmlFor="password">Password</label>
            <input
              autoComplete="current-password"
              id="password"
              name="password"
              onChange={handlePasswordChange}
              placeholder="Enter your password"
              required
              type="password"
              value={password}
            />
          </div>

          <button className={style.submitButton} type="submit">
            Sign in
            <span aria-hidden="true">→</span>
          </button>
        </form>

        <p className={style.footerText}>Role selection is for demo navigation only.</p>
      </section>
    </main>
  )
}

export default Login
