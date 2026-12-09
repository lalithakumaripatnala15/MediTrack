import { useState } from "react";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      // Replace this with your existing login API
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Invalid email or password."
        );
      }

      // Get logged-in user from backend response
const loggedInUser = result.data;

// Save user information
localStorage.setItem(
  "meditrackUser",
  JSON.stringify(loggedInUser)
);

// Save token if backend provides one
if (result.token) {
  localStorage.setItem(
    "meditrackToken",
    result.token
  );
}

// Tell App that login was successful
if (onLogin) {
  onLogin(loggedInUser);
}

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="professional-login-page">

      <div className="login-wrapper">

        {/* =================================
            LEFT BRANDING PANEL
        ================================= */}

        <section className="login-brand-panel">

          <div className="brand-content">

            <div className="brand-logo">
              <span className="brand-logo-icon">
                +
              </span>

              <span>
                MediTrack
              </span>
            </div>

            <h1>
              Smarter Medicine.
              <br />
              Safer Inventory.
            </h1>

            <p>
              Manage your medicine inventory,
              monitor stock levels, and stay ahead
              of expiry dates with confidence.
            </p>

            <div className="brand-features">

              <div className="brand-feature">
                <span>✓</span>
                <p>
                  Real-time medicine inventory
                </p>
              </div>

              <div className="brand-feature">
                <span>✓</span>
                <p>
                  Stock level monitoring
                </p>
              </div>

              <div className="brand-feature">
                <span>✓</span>
                <p>
                  Medicine expiry tracking
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* =================================
            RIGHT LOGIN PANEL
        ================================= */}

        <section className="login-form-panel">

          <div className="login-form-container">

            {/* Header */}

            <div className="professional-login-header">

              <div className="mobile-brand-logo">
                <span className="brand-logo-icon">
                  +
                </span>

                MediTrack
              </div>

              <h2>
                Welcome back
              </h2>

              <p>
                Sign in to access your MediTrack dashboard
              </p>

            </div>

            {/* Error */}

            {error && (
              <div
                className="professional-login-error"
                role="alert"
              >
                <span>!</span>

                <p>
                  {error}
                </p>
              </div>
            )}

            {/* Login Form */}

            <form
              className="professional-login-form"
              onSubmit={handleSubmit}
            >

              {/* Email */}

              <div className="login-input-group">

                <label htmlFor="login-email">
                  Email Address
                </label>

                <div className="login-input-wrapper">

                  <span
                    className="login-input-icon"
                    aria-hidden="true"
                  >
                    @
                  </span>

                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    autoComplete="email"
                    required
                  />

                </div>

              </div>

              {/* Password */}

              <div className="login-input-group">

                <div className="password-label-row">

                  <label htmlFor="login-password">
                    Password
                  </label>

                  <button
                    type="button"
                    className="forgot-password"
                    onClick={() =>
                      alert(
                        "Please contact your administrator to reset your password."
                      )
                    }
                  >
                    Forgot password?
                  </button>

                </div>

                <div className="login-input-wrapper">

                  <span
                    className="login-input-icon"
                    aria-hidden="true"
                  >
                    #
                  </span>

                  <input
                    id="login-password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword
                      ? "Hide"
                      : "Show"}
                  </button>

                </div>

              </div>

              {/* Remember Me */}

              <div className="remember-me">

                <label>

                  <input
                    type="checkbox"
                  />

                  <span>
                    Remember me
                  </span>

                </label>

              </div>

              {/* Submit */}

              <button
                type="submit"
                className="professional-login-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="login-spinner"></span>
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>

            </form>

            {/* Footer */}

            <div className="login-security-note">

              <span>
                🔒
              </span>

              <p>
                Your account information is protected
                with secure authentication.
              </p>

            </div>

            <p className="login-footer">
              © 2026 MediTrack. Medicine Inventory
              Management System.
            </p>

          </div>

        </section>

      </div>

    </main>
  );
};

export default Login;