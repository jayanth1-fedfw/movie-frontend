const LoginPage = () => {
  return (
    <div className="login-container">
      <div className="login-card">
        <h2 style={{ marginBottom: "1.5rem", textAlign: "center" }}>Welcome Back</h2>
        <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.4rem", color: "var(--text-secondary)" }}>Email</label>
            <input
              type="email"
              required
              style={{
                width: "100%",
                padding: "0.8rem 1rem",
                borderRadius: "12px",
                border: "1px solid var(--border)",
                background: "var(--bg-card)",
                color: "var(--text-primary)",
                outline: "none",
              }}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.4rem", color: "var(--text-secondary)" }}>Password</label>
            <input
              type="password"
              required
              style={{
                width: "100%",
                padding: "0.8rem 1rem",
                borderRadius: "12px",
                border: "1px solid var(--border)",
                background: "var(--bg-card)",
                color: "var(--text-primary)",
                outline: "none",
              }}
            />
          </div>
          <button type="submit" className="nav-link" style={{ marginTop: "0.5rem" }}>Login</button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
