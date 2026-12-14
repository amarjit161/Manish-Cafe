import type { Metadata } from "next";
import { OtpForm } from "./otp-form";

export const metadata: Metadata = {
  title: "Verify OTP · Manish Cafe & Cyber Zone",
  robots: { index: false },
};

// UI only. Nothing links here yet (see the TODO in otp-form.tsx).
export default function VerifyOtpPage() {
  return <OtpForm />;
}
