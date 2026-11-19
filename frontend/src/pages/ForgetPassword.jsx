import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function ForgotPassword() {
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setStep("code");
      } else {
        setError(data.message || "Unable to send verification code.");
      }
    } catch {
      setError("Server connection error. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/verify-reset-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setStep("password");
      } else {
        setError(data.message || "Invalid verification code.");
      }
    } catch {
      setError("Server connection error. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setStep("done");
      } else {
        setError(data.message || "Failed to reset password.");
      }
    } catch {
      setError("Server connection error. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 transition-all duration-200 focus:border-[#ff4d00] focus:outline-none focus:ring-4 focus:ring-[#ff4d00]/10";

  const buttonClass =
    "w-full flex items-center justify-center gap-2 rounded-xl bg-[#ff4d00] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#ff4d00]/25 transition-all hover:bg-[#e64500] focus:outline-none focus:ring-4 focus:ring-[#ff4d00]/20 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer";

  return (
    <main className="min-h-screen bg-[#fffaf5] flex flex-col justify-between font-sans antialiased selection:bg-[#ff4d00] selection:text-white">
      <header className="w-full px-8 py-6 flex items-center justify-between max-w-7xl mx-auto">
        <Link to="/landing" className="flex items-center gap-2.5 group">
          <img src="/logo.png" alt="Tandav Logo" className="h-8 w-auto transition-transform group-hover:scale-105" />
          <span className="text-lg font-bold tracking-tight text-[#0f172a]">Tandav</span>
        </Link>
        <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-[#0f172a] transition-colors">
          Remember your password? <span className="text-[#ff4d00] font-semibold hover:underline">Sign in</span>
        </Link>
      </header>

      <section className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#fff1e6] text-[#ff4d00] mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
                </svg>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f172a]">
                {step === "email" && "Reset your password"}
                {step === "code" && "Enter verification code"}
                {step === "password" && "Create new password"}
                {step === "done" && "Password updated"}
              </h1>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                {step === "email" && "Enter your registered email to receive a 6-digit verification code."}
                {step === "code" && `We sent a 6-digit code to ${email}.`}
                {step === "password" && "Choose a strong new password for your account."}
                {step === "done" && "Your password has been reset. You can now sign in."}
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
              >
                {error}
              </div>
            )}

            {step === "email" && (
              <form onSubmit={handleSendCode} className="space-y-5">
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <button type="submit" disabled={loading} className={buttonClass}>
                  {loading ? "Checking & sending..." : "Send Verification Code"}
                </button>
              </form>
            )}

            {step === "code" && (
              <form onSubmit={handleVerifyCode} className="space-y-5">
                <div>
                  <label htmlFor="code" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    6-Digit Verification Code
                  </label>
                  <input
                    id="code"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    placeholder="123456"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                    className={`${inputClass} text-center tracking-[0.35em] font-bold text-base`}
                  />
                </div>
                <button type="submit" disabled={loading} className={buttonClass}>
                  {loading ? "Verifying..." : "Verify Code"}
                </button>
              </form>
            )}

            {step === "password" && (
              <form onSubmit={handleResetPassword} className="space-y-5">
                <div>
                  <label htmlFor="newPassword" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    New Password
                  </label>
                  <input
                    id="newPassword"
                    type="password"
                    minLength={6}
                    required
                    placeholder="At least 6 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    Confirm New Password
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    minLength={6}
                    required
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <button type="submit" disabled={loading} className={buttonClass}>
                  {loading ? "Updating password..." : "Reset Password"}
                </button>
              </form>
            )}

            {step === "done" && (
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#0f172a] py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-slate-800 cursor-pointer"
              >
                Return to Login
              </button>
            )}
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Protected by enterprise-grade security protocols.
          </p>
        </div>
      </section>

      <footer className="w-full px-8 py-6 text-center text-xs text-slate-400 max-w-7xl mx-auto">
        © {new Date().getFullYear()} Tandav Inc. All rights reserved.
      </footer>
    </main>
  );
}

export default ForgotPassword;