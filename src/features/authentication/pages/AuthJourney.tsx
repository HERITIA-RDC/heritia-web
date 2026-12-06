import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import { useAuth } from "@/shared/auth";

import { AccountCreatedPage } from "./AccountCreated/AccountCreatedPage";
import { FirstLoginPage } from "./FirstLogin/FirstLoginPage";
import { PersonalizationPage } from "./Personalization/PersonalizationPage";
import { VerifyEmailPage } from "./VerifyEmail/VerifyEmailPage";

type JourneyStep =
  "verify-email" | "first-login" | "personalization" | "account-created";

export function AuthJourney({ step }: { step: JourneyStep }) {
  const auth = useAuth();
  const navigate = useNavigate();
  const [interests, setInterests] = useState(auth.interests);
  const [province, setProvince] = useState(auth.province);

  if (step === "verify-email") {
    return <VerifyEmailPage />;
  }

  if (!auth.user) {
    return <Navigate to="/auth/login" replace />;
  }

  if (auth.step !== step && auth.step !== "done") {
    return <Navigate to={`/auth/${auth.step ?? "login"}`} replace />;
  }

  if (step === "first-login") {
    return (
      <FirstLoginPage
        onContinue={() => {
          auth.advanceToPersonalization();
          navigate("/auth/personalization");
        }}
      />
    );
  }

  if (step === "personalization") {
    return (
      <PersonalizationPage
        selectedInterests={interests}
        selectedProvince={province}
        onInterestsChange={setInterests}
        onProvinceChange={setProvince}
        onContinue={() => {
          auth.updatePersonalization(interests, province);
          navigate("/auth/account-created");
        }}
      />
    );
  }

  return (
    <AccountCreatedPage
      userName={auth.user.name}
      onStartExploring={() => {
        auth.complete();
        navigate("/profile");
      }}
    />
  );
}
