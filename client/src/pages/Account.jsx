import AccountModal from "../components/AccountModal";

export default function AccountPage() {
  return (
    <AccountModal
      variant="page"          // ← renders centered on the page (no overlay)
      showAdminLink={true}    // ← shows “Login as Admin” under “Register Now”
      // Hook these up later to your API:
      // onLoginEmail={(email, pass, remember) => api.post("/auth/login", { email, password: pass })}
      // onLoginPhone={(phone, remember) => api.post("/auth/otp/request", { phone })}
      // onRegister={(name, email, pass) => api.post("/auth/register", { name, email, password: pass })}
      // onGoogle={() => startGoogleFlow()}
    />
  );
}
