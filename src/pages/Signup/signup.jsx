import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css";

const API_BASE_URL =
  "https://vora-career-assistant-backend.onrender.com";

function Signup({ onLogin }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [loading, setLoading] = useState(false);

  // SIGNUP FUNCTION
  const handleSignup = async (event) => {
    event.preventDefault();

    setMessage("");
    setMessageType("");

    if (!email.trim() || !password) {
      setMessage("Please enter email and password.");
      setMessageType("danger");
      return;
    }

    setLoading(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();

      const response = await fetch(
        `${API_BASE_URL}/api/auth/signup/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: normalizedEmail,
            password: password,
          }),
        }
      );

      const data = await response.json();

      console.log("Signup response:", data);

      if (!response.ok) {
        setMessage(
          data.message ||
            data.detail ||
            data.error ||
            data.email?.[0] ||
            data.password?.[0] ||
            JSON.stringify(data)
        );

        setMessageType("danger");
        return;
      }

      // OTP SENT SUCCESSFULLY

      // Store email temporarily for OTP verification
      sessionStorage.setItem(
        "vora_pending_email",
        data.email || normalizedEmail
      );

      setMessage(
        data.message ||
          "OTP sent successfully! Please check your email."
      );

      setMessageType("success");

      // Clear password after successful OTP request
      setPassword("");

      // Navigate to OTP verification page
      navigate("/verify-otp");

    } catch (error) {
      console.error("Signup error:", error);

      setMessage(
        "Cannot connect to VORA backend. Please try again."
      );

      setMessageType("danger");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">

      {/* NAVBAR */}

      <nav className="signup-navbar">

        <div className="signup-navbar-content">

          <div className="signup-logo">
            VORA AI
          </div>

          <div className="signup-navbar-text">
            AI Career Assistant
          </div>

        </div>

      </nav>

      {/* MAIN */}

      <main className="signup-main">

        {/* LEFT SECTION */}

        <section className="signup-left">

          <div className="signup-left-content">

            <div className="signup-badge">
              AI-POWERED CAREER ASSISTANT
            </div>

            <h1>
              Build Your Career
              <br />
              With{" "}
              <span>VORA AI</span>
            </h1>

            <p>
              Your personalized AI career assistant
              designed to help you understand your resume,
              identify skill gaps, create learning plans,
              and prepare for your dream job.
            </p>

            <div className="signup-features">

              <div className="feature-item">
                <span>✓</span>
                AI Resume Analysis
              </div>

              <div className="feature-item">
                <span>✓</span>
                Skill Gap Identification
              </div>

              <div className="feature-item">
                <span>✓</span>
                Personalized Learning Roadmap
              </div>

              <div className="feature-item">
                <span>✓</span>
                Job Recommendations
              </div>

              <div className="feature-item">
                <span>✓</span>
                Interview Preparation
              </div>

            </div>

          </div>

        </section>

        {/* RIGHT SECTION */}

        <section className="signup-right">

          <div className="signup-form-container">

            <div className="signup-form-header">

              <h2>
                Create Your Account
              </h2>

              <p>
                Start your AI-powered career journey
              </p>

            </div>

            {/* MESSAGE */}

            {message && (
              <div
                className={`signup-message ${messageType}`}
                role="alert"
              >
                {message}
              </div>
            )}

            {/* SIGNUP FORM */}

            <form onSubmit={handleSignup}>

              {/* EMAIL */}

              <div className="form-group">

                <label htmlFor="signup-email">
                  Email
                </label>

                <input
                  id="signup-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  autoComplete="email"
                  required
                />

              </div>

              {/* PASSWORD */}

              <div className="form-group">

                <label htmlFor="signup-password">
                  Password
                </label>

                <div className="password-input-wrapper">

                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    autoComplete="new-password"
                    required
                  />

                  {/* PASSWORD VISIBILITY TOGGLE */}

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword((previous) => !previous)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    title={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >

                    {showPassword ? (

                      /* EYE WITH SLASH */

                      <svg
                        viewBox="0 0 24 24"
                        width="21"
                        height="21"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 3l18 18" />
                        <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                        <path d="M9.9 5.2A11 11 0 0112 5c5 0 9 7 9 7a15 15 0 01-3 3.5" />
                        <path d="M6.2 6.2C3.5 8 3 12 3 12s4 7 9 7a10 10 0 004.1-.9" />
                      </svg>

                    ) : (

                      /* NORMAL EYE */

                      <svg
                        viewBox="0 0 24 24"
                        width="21"
                        height="21"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>

                    )}

                  </button>

                </div>

              </div>

              {/* CREATE ACCOUNT BUTTON */}

              <button
                type="submit"
                className="signup-button"
                disabled={loading}
              >
                {loading
                  ? "Creating Account..."
                  : "Create Account"}
              </button>

            </form>

            {/* LOGIN */}

            <div className="login-link">

              <span>
                Already have an account?
              </span>

              <button
                type="button"
                onClick={onLogin}
              >
                Login
              </button>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Signup;