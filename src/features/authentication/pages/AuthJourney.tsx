import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "@/shared/auth";
import { useToast } from "@/shared/components/feedback/Toast/useToast";
import { VerifyEmailPage } from "./VerifyEmail/VerifyEmailPage";
import { FirstLoginPage } from "./FirstLogin/FirstLoginPage";
import { PersonalizationPage } from "./Personalization/PersonalizationPage";
import { AccountCreatedPage } from "./AccountCreated/AccountCreatedPage";

export function AuthJourney({ step }: { step: "verify-email" | "first-login" | "personalization" | "account-created" }) {
  const auth = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [interests, setInterests] = useState(auth.interests);
  const [province, setProvince] = useState(auth.province);
  if (!auth.user) return <Navigate to="/auth/login" replace />;
  if (auth.step !== step && auth.step !== "done") return <Navigate to={`/auth/${auth.step ?? "login"}`} replace />;

  if (step === "verify-email") return <VerifyEmailPage email={auth.user.email} code={code} onCodeChange={setCode} codeError={error} onVerify={() => {
    try { auth.verifyEmail(code); toast.success("Adresse vérifiée"); navigate("/auth/first-login"); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Code invalide."); }
  }} onResend={() => toast.info("Mode démonstration", "Saisissez un code de six chiffres pour continuer.")} onBack={() => navigate("/auth/register")} />;
  if (step === "first-login") return <FirstLoginPage onContinue={() => { auth.advanceToPersonalization(); navigate("/auth/personalization"); }} />;
  if (step === "personalization") return <PersonalizationPage selectedInterests={interests} selectedProvince={province} onInterestsChange={setInterests} onProvinceChange={setProvince} onContinue={() => {
    auth.updatePersonalization(interests, province);
    navigate("/auth/account-created");
  }} />;
  return <AccountCreatedPage userName={auth.user.name} onStartExploring={() => { auth.complete(); navigate("/profile"); }} />;
}
