import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./verifyotp.css";

const API_BASE_URL =
  "https://vora-career-assistant-backend.onrender.com";

function VerifyOTP({ onSuccess }) {
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  // Get email stored during signup
  const email = sessionStorage.getItem("vora_pending_email");

  // VERIFY OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (!email) {
      setMessage("Email not found. Please try signing up again.");
      setMessageType("error");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setMessage("Please enter a valid 6-digit OTP.");
      setMessageType("error");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/verify-otp/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            otp: otp,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
          data.error ||
          "OTP verification failed."
        );
      }

      // Check authentication tokens
      if (!data.access || !data.refresh) {
        throw new Error(
          "Authentication tokens were not returned."
        );
      }

      // Check App.jsx callback
      if (typeof onSuccess !== "function") {
        throw new Error(
          "Authentication callback is missing. Please check the VerifyOTP route in App.jsx."
        );
      }

      // Save JWT tokens
      localStorage.setItem(
        "vora_access_token",
        data.access
      );

      localStorage.setItem(
        "vora_refresh_token",
        data.refresh
      );

      // Remove temporary email
      sessionStorage.removeItem("vora_pending_email");

      setMessage("Email verified successfully!");
      setMessageType("success");

      // Update authentication state and navigate
      onSuccess();

    } catch (error) {
      console.error("OTP Verification Error:", error);

      setMessage(
        error.message ||
        "Something went wrong. Please try again."
      );

      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  // RESEND OTP
  const handleResendOTP = async () => {
    setMessage("");
    setMessageType("");

    if (!email) {
      setMessage("Email not found. Please sign up again.");
      setMessageType("error");
      return;
    }

    setResending(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/resend-otp/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
          data.error ||
          "Unable to resend OTP."
        );
      }

      setOtp("");

      setMessage(
        data.message ||
        "A new OTP has been sent to your email."
      );

      setMessageType("success");

    } catch (error) {
      setMessage(
        error.message ||
        "Unable to resend OTP. Please try again."
      );

      setMessageType("error");

    } finally {
      setResending(false);
    }
  };

  return (
    <div className="verify-otp-page">

      <div className="verify-otp-card">

        {/* LOGO */}

        <div className="verify-otp-logo">
          <h2>VORA AI</h2>
          <p>AI Career Assistant</p>
        </div>

        {/* EMAIL ICON */}

        <div className="verify-otp-icon">
          <span>✉</span>
        </div>

        <h1>Verify Your Email</h1>

        <p className="verify-otp-description">
          We've sent a 6-digit verification code to:
        </p>

        <p className="verify-otp-email">
          {email || "Email not available"}
        </p>

        {/* OTP FORM */}

        <form onSubmit={handleVerifyOTP}>

          <label htmlFor="otp">
            Enter Verification Code
          </label>

          <input
            id="otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) =>
              setOtp(
                e.target.value.replace(/\D/g, "").slice(0, 6)
              )
            }
            maxLength={6}
            required
          />

          <button
            type="submit"
            className="verify-otp-button"
            disabled={loading || !email}
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>

        </form>

        {/* MESSAGE */}

        {message && (
          <div
            className={`verify-otp-message ${messageType}`}
            role="alert"
          >
            {message}
          </div>
        )}

        {/* RESEND OTP */}

        <div className="resend-otp-section">

          <p>
            Didn't receive the verification code?
          </p>

          <button
            type="button"
            onClick={handleResendOTP}
            disabled={resending || !email}
          >
            {resending ? "Sending..." : "Resend OTP"}
          </button>

        </div>

        {/* BACK TO SIGNUP */}

        <button
          type="button"
          className="back-to-signup"
          onClick={() => navigate("/signup")}
        >
          Back to Signup
        </button>

      </div>

    </div>
  );
}

export default VerifyOTP;