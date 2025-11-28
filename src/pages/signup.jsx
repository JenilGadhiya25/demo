import React, { useState, useEffect } from "react";
import axios from "axios";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); // 1 = signup, 2 = otp verify
  const [message, setMessage] = useState("");
  const [timer, setTimer] = useState(0); // countdown timer in seconds
  const [isResending, setIsResending] = useState(false);
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Countdown timer logic
  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  // Step 1: Register user and send OTP
  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/register",
        formData
      );
      setMessage(res.data.message);
      setStep(2);
      setTimer(300); // 5-minute countdown
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/verify-otp",
        {
          email: formData.email.trim(),
          otp: otp.trim(),
        }
      );
      setMessage(res.data.message);

      // Reset form and step after successful verification
      setStep(1);
      setFormData({ name: "", email: "", password: "" });
      setOtp("");
      setTimer(0);
    } catch (err) {
      setMessage(err.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    setIsResending(true);
    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/resend-otp",
        { email: formData.email.trim() }
      );
      setMessage(res.data.message || "New OTP sent to your email!");
      setTimer(300); // Reset 5-minute timer
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to resend OTP. Try again.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="container mt-5">
      <div
        className="card p-4 shadow-lg"
        style={{ maxWidth: "400px", margin: "auto" }}
      >
        <h3 className="text-center mb-3">Sign Up</h3>

        {message && <div className="alert alert-info">{message}</div>}

        {step === 1 ? (
          <form onSubmit={handleSignup}>
            <div className="mb-3">
              <label>Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label>Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send OTP 📩"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <p className="text-center text-muted">
              OTP sent to <strong>{formData.email}</strong>
            </p>

            <div className="mb-3">
              <label>Enter OTP</label>
              <input
                type="text"
                className="form-control"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-success w-100 mb-2"
              disabled={loading || !otp}
            >
              {loading ? "Verifying..." : "Verify OTP ✅"}
            </button>

            <div className="text-center">
              {timer > 0 ? (
                <span className="text-muted">
                  Resend OTP in {timer}s
                </span>
              ) : (
                <button
                  type="button"
                  className="btn btn-link p-0"
                  onClick={handleResendOtp}
                  disabled={isResending}
                >
                  {isResending ? "Sending..." : "Resend OTP 🔁"}
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Signup;
