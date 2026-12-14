import type { Metadata } from "next";
import { SupportContent } from "@/components/support/support-content";

export const metadata: Metadata = {
  title: "Support · Manish Cafe & Cyber Zone",
  description: "Find answers, track a Seva request, or get in touch with Manish Cafe & Cyber Zone.",
};

export default function SupportPage() {
  return <SupportContent />;
}
