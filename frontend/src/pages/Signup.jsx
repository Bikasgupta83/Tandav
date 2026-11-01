
import { useState } from "react";

export function SignupPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    organizationName: "",
    organizationCategory: "",
    phone: "",
    username: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100";

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

  const showMessage = (text, type = "error") => {
    setMessage(text);
    setMessageType(type);
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMessage("");
  };

  // Email verification button (functionality will be added later)
  const handleEmailVerify = () => {
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      formData.email
    );

    if (!validEmail) {
      showMessage("Please enter a valid email address.");
      return;
    }

    showMessage(
      "Email verification functionality will be added soon.",
      "info"
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.organizationName.trim() ||
      !formData.organizationCategory ||
      !formData.username.trim()
    ) {
      showMessage("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      showMessage("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      showMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (formData.password.length < 8) {
      showMessage("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      showMessage("Passwords do not match.");
      return;
    }

    if (!formData.termsAccepted) {
      showMessage("Please accept the Terms & Conditions.");
      return;
    }

    showMessage(
      "All frontend validations passed. Registration API will be connected later.",
      "info"
    );

    console.log("Signup Form Data:", formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-indigo-100 px-4 py-6 sm:px-8 sm:py-10">

      <div className="mx-auto grid min-h-[90vh] max-w-6xl overflow-hidden rounded-3xl border border-white/80 bg-white shadow-2xl shadow-violet-200/60 lg:grid-cols-[0.85fr_1.15fr]">

        {/* Branding panel */}
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-violet-700 via-violet-800 to-indigo-950 p-10 text-white lg:flex">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-white/10" />
          <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl font-extrabold text-violet-800 shadow-lg">
              T
            </div>

            <span className="text-2xl font-bold tracking-tight">
              Tandav
            </span>
          </div>

          <div className="relative z-10 my-12">

            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-violet-200">
              Your digital workspace
            </p>

            <h1 className="max-w-md text-4xl font-bold leading-tight xl:text-5xl">
              Everything your business needs to grow online.
            </h1>

            <p className="mt-6 max-w-sm text-base leading-7 text-violet-100">
              Build your online presence, manage your team, and organize
              customer enquiries — all from one workspace.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Manage your organization in one place",
                "Build and manage your website",
                "Keep customer enquiries organized",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-sm">
                    ✓
                  </span>

                  <span className="text-sm text-violet-50">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="relative z-10 text-xs text-violet-200">
            Create your workspace. Start your journey.
          </p>
        </aside>

        {/* Sign-up form */}
        <main className="px-5 py-7 sm:px-10 sm:py-10 lg:px-12 lg:py-12">

          {/* Mobile brand header */}
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-700 text-xl font-bold text-white">
              T
            </div>

            <span className="text-2xl font-bold text-slate-900">
              Tandav
            </span>
          </div>

          {/* Form heading */}
          <div className="mb-8">

            <p className="mb-2 text-xs font-bold tracking-[0.2em] text-violet-700">
              GET STARTED
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Create your account
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Fill in your details to set up your Tandav workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* 1. Full name */}
            <div>
              <label htmlFor="fullName" className={labelClass}>
                Full Name <span className="text-red-500">*</span>
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* 2. Email address */}
            <div>
              <label htmlFor="email" className={labelClass}>
                Email Address <span className="text-red-500">*</span>
              </label>

              <div className="flex gap-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@organization.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass + " min-w-0 flex-1"}
                  required
                />

                <button
                  type="button"
                  onClick={handleEmailVerify}
                  className="shrink-0 rounded-xl bg-violet-100 px-4 text-sm font-bold text-violet-700 transition hover:bg-violet-200"
                >
                  Verify
                </button>
              </div>
            </div>

            {/* 3. Organization name */}
            <div>
              <label htmlFor="organizationName" className={labelClass}>
                Organization Name <span className="text-red-500">*</span>
              </label>

              <input
                id="organizationName"
                name="organizationName"
                type="text"
                autoComplete="organization"
                placeholder="Enter your organization name"
                value={formData.organizationName}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* 4. Organization category */}
            <div>
              <label htmlFor="organizationCategory" className={labelClass}>
                Organization Category <span className="text-red-500">*</span>
              </label>

              <select
                id="organizationCategory"
                name="organizationCategory"
                value={formData.organizationCategory}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select organization category</option>
                <option value="IT & Software">IT & Software</option>
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
                <option value="E-commerce & Retail">E-commerce & Retail</option>
                <option value="Finance & Banking">Finance & Banking</option>
                <option value="Marketing & Advertising">Marketing & Advertising</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Consulting">Consulting</option>
                <option value="Real Estate">Real Estate</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* 5. Phone number */}
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number <span className="text-red-500">*</span>
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel-national"
                inputMode="numeric"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* 6. Username */}
            <div>
              <label htmlFor="username" className={labelClass}>
                Username <span className="text-red-500">*</span>
              </label>

              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="Choose a username"
                value={formData.username}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* 7. New password */}
            <div>
              <label htmlFor="password" className={labelClass}>
                New Password <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  minLength={8}
                  value={formData.password}
                  onChange={handleChange}
                  className={inputClass + " pr-20"}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-violet-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* 8. Confirm password */}
            <div>
              <label htmlFor="confirmPassword" className={labelClass}>
                Confirm Password <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Enter the same password again"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={inputClass + " pr-20"}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((previous) => !previous)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-violet-700"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* 9. Terms and conditions */}
            <div className="flex items-start gap-3 pt-1">
              <input
                id="termsAccepted"
                name="termsAccepted"
                type="checkbox"
                checked={formData.termsAccepted}
                onChange={handleChange}
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-violet-700"
                required
              />

              <label
                htmlFor="termsAccepted"
                className="text-sm leading-6 text-slate-600"
              >
                I agree to the{" "}
                <a
                  href="/terms"
                  className="font-semibold text-violet-700 hover:underline"
                >
                  Terms &amp; Conditions
                </a>{" "}
                and{" "}
                <a
                  href="/privacy"
                  className="font-semibold text-violet-700 hover:underline"
                >
                  Privacy Policy
                </a>.
              </label>
            </div>

            {/* Validation and status messages */}
            {message && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl px-4 py-3 text-sm ${
                  messageType === "error"
                    ? "bg-red-50 text-red-700"
                    : "bg-violet-50 text-violet-800"
                }`}
              >
                {message}
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-violet-700 py-3.5 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-800 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-violet-200"
            >
              Create Account
            </button>

            {/* Link to sign-in page */}
            <p className="pt-2 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <a
                href="/login"
                className="font-bold text-violet-700 hover:underline"
              >
                Sign in
              </a>
            </p>
          </form>

          {/* Security note */}
          <p className="mt-7 text-center text-xs leading-5 text-slate-400">
            Your account details should be securely processed by
            Tandav&apos;s backend.
          </p>
        </main>
      </div>
    </div>
  );
}

export default SignupPage;
