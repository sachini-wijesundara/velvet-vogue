// src/components/AccountModal.jsx
import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Modal from "./Modal";

export default function AccountModal({
  open = true,
  onClose,
  variant = "modal",          // "modal" | "page"
  showAdminLink = true,

  // Optional callbacks you can wire later:
  onLoginEmail,  // (email, password, remember)
  onLoginPhone,  // (phone, remember)
  onRegister,    // (name, email, password)
  onGoogle,      // () => void
}) {
  const [tab, setTab] = useState("login");            // 'login' | 'register'
  const [loginMode, setLoginMode] = useState("phone");// 'phone' | 'email'
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const sriPrefix = "+94";
  const phoneDigits = useMemo(() => phone.replace(/[^\d]/g, ""), [phone]);

  const resetErrors = () => setErr("");

  const handleLogin = async (e) => {
    e.preventDefault();
    resetErrors();
    setLoading(true);
    try {
      if (loginMode === "phone") {
        if (phoneDigits.length < 9) { setErr("Please enter a valid Sri Lankan mobile number."); return; }
        await onLoginPhone?.(`${sriPrefix}${phoneDigits}`, remember);
      } else {
        if (!email.trim()) { setErr("Please enter your email."); return; }
        if (!pass) { setErr("Please enter your password."); return; }
        await onLoginEmail?.(email.trim(), pass, remember);
      }
      onClose?.();
    } catch (e2) {
      setErr(e2?.message || "Login failed. Please try again.");
    } finally { setLoading(false); }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    resetErrors();
    setLoading(true);
    try {
      if (!name.trim()) { setErr("Please enter your name."); return; }
      if (!email.trim()) { setErr("Please enter your email."); return; }
      if (!pass || pass.length < 6) { setErr("Password must be at least 6 characters."); return; }
      await onRegister?.(name.trim(), email.trim(), pass);
      onClose?.();
    } catch (e2) {
      setErr(e2?.message || "Registration failed. Please try again.");
    } finally { setLoading(false); }
  };

  const GoogleIcon = (
    <svg viewBox="0 0 48 48" className="w-5 h-5" aria-hidden="true">
      <path fill="#FFC107" d="M43.611 20.083h-1.611V20H24v8h11.303C33.972 31.91 29.398 35 24 35c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.06 0 5.847 1.153 7.963 3.037l5.657-5.657C33.95 5.053 29.21 3 24 3 12.954 3 4 11.954 4 23s8.954 20 20 20 20-8.954 20-20c0-1.34-.138-2.646-.389-3.917z"/>
      <path fill="#FF3D00" d="M6.306 14.691l6.575 4.819C14.286 16.191 18.761 13 24 13c3.06 0 5.847 1.153 7.963 3.037l5.657-5.657C33.95 5.053 29.21 3 24 3 15.311 3 7.889 8.064 6.306 14.691z"/>
      <path fill="#4CAF50" d="M24 43c5.315 0 10.164-2.036 13.78-5.351l-6.362-5.374C29.392 33.575 26.861 34.5 24 34.5c-5.37 0-9.93-3.586-11.56-8.46l-6.51 5.01C8.483 37.808 15.592 43 24 43z"/>
      <path fill="#1976D2" d="M43.611 20.083H24v8h11.303c-1.351 3.827-5.067 6.583-11.303 6.583-5.37 0-9.93-3.586-11.56-8.46l-6.51 5.01C8.483 37.808 15.592 43 24 43c11.046 0 20-8.954 20-20 0-1.34-.138-2.646-.389-3.917z"/>
    </svg>
  );

  // ——— Inner card content (shared by both modal & page) ———
  const card = (
    <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-xl">
      {/* Title + tab switch */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl font-extrabold">Account</h2>
        <div className="bg-ebony/5 rounded-xl p-1 flex gap-1">
          <button
            onClick={() => { setTab("login"); resetErrors(); }}
            className={`px-3 py-1 rounded-lg text-sm font-semibold ${
              tab === "login" ? "bg-white shadow" : "opacity-70 hover:opacity-100"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => { setTab("register"); resetErrors(); }}
            className={`px-3 py-1 rounded-lg text-sm font-semibold ${
              tab === "register" ? "bg-white shadow" : "opacity-70 hover:opacity-100"
            }`}
          >
            Register
          </button>
        </div>
      </div>

      {err && (
        <div className="mb-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {err}
        </div>
      )}

      {/* LOGIN */}
      {tab === "login" && (
        <>
          <div className="flex gap-6 mb-4 text-lg font-semibold">
            <button
              className={loginMode === "phone" ? "text-ebony border-b-2 border-ebony" : "text-gray-400"}
              onClick={() => { setLoginMode("phone"); resetErrors(); }}
            >
              Use Phone Number
            </button>
            <button
              className={loginMode === "email" ? "text-ebony border-b-2 border-ebony" : "text-gray-400"}
              onClick={() => { setLoginMode("email"); resetErrors(); }}
            >
              Use Email Address
            </button>
          </div>

          <form className="grid gap-3" onSubmit={handleLogin}>
            {loginMode === "phone" ? (
              <div className="flex items-center gap-2 border rounded-xl px-3 py-2">
                <span className="text-xl">🇱🇰</span>
                <span className="text-gray-500 select-none">+94</span>
                <input
                  className="flex-1 outline-none"
                  placeholder="71 234 5678"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            ) : (
              <>
                <input
                  className="input"
                  placeholder="Email address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  className="input"
                  placeholder="Password"
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                />
              </>
            )}

            <label className="flex items-center gap-2 text-sm select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember Me
            </label>

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? "Please wait…" : "Continue →"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-gray-400 text-sm">OR</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* Google */}
          <button
            type="button"
            className="w-full rounded-xl bg-[#EA4335] text-white py-2 font-semibold inline-flex items-center justify-center gap-2"
            onClick={async () => {
              try {
                setLoading(true);
                await onGoogle?.();
                onClose?.();
              } catch (e2) {
                setErr(e2?.message || "Google sign-in failed.");
              } finally { setLoading(false); }
            }}
          >
            {GoogleIcon}
            Continue with Google
          </button>
        </>
      )}

      {/* REGISTER */}
      {tab === "register" && (
        <form className="grid gap-3" onSubmit={handleRegister}>
          <input className="input" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="input" placeholder="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input" placeholder="Password (min 6 chars)" type="password" value={pass} onChange={(e) => setPass(e.target.value)} />
          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? "Please wait…" : "Create Account"}
          </button>
        </form>
      )}

      {/* Footer links – centered; admin below “Register Now” */}
      <div className="mt-6 text-sm text-center">
        {tab === "login" ? (
          <>
            <span className="text-gray-500">
              Not a member yet?{" "}
              <button className="link" onClick={() => { setTab("register"); resetErrors(); }}>
                Register Now
              </button>
            </span>
            {showAdminLink && (
              <div className="mt-2">
                <Link to="/admin" className="font-semibold text-primary" onClick={onClose}>
                  Login as Admin
                </Link>
              </div>
            )}
          </>
        ) : (
          <>
            <span className="text-gray-500">
              Already have an account?{" "}
              <button className="link" onClick={() => { setTab("login"); resetErrors(); }}>
                Login
              </button>
            </span>
            {showAdminLink && (
              <div className="mt-2">
                <Link to="/admin" className="font-semibold text-primary" onClick={onClose}>
                  Login as Admin
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );

  // Render as centered page or modal overlay
  if (variant === "page") {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-ivory px-4">
        {card}
      </div>
    );
  }

  // default modal
  return (
    <Modal open={open} onClose={onClose}>
      {card}
    </Modal>
  );
}
