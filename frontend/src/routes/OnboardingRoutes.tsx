import { Routes, Route } from "react-router-dom";
import WelcomePage from "../pages/onboarding/WelcomePage";
import LoginPage from "../pages/onboarding/LoginPage";
import SignupPage from "../pages/onboarding/SignupPage";
import RegisterPage from "../pages/onboarding/RegisterPage";
import FindPasswordPage from "../pages/onboarding/FindPasswordPage";
import OnboardingCompletePage from "../pages/onboarding/OnboardingCompletePage";
import { RegistProvider } from "../contexts/RegistContext";
import { EmailVerificationProvider } from "../contexts/EmailVerificationContext";

export default function OnboardingRoutes() {
  return (
    <RegistProvider>
      <Routes>
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/signup"
          element={
            <EmailVerificationProvider>
              <SignupPage />
            </EmailVerificationProvider>
          }
        />
        <Route
          path="/register"
          element={
            <EmailVerificationProvider>
              <RegisterPage />
            </EmailVerificationProvider>
          }
        />

        <Route path="/find-password" element={<FindPasswordPage />} />
        <Route path="/complete" element={<OnboardingCompletePage />} />
      </Routes>
    </RegistProvider>
  );
}
