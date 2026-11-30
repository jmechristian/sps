import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { RegisterWizard } from "@/components/RegisterWizard";

export const metadata: Metadata = {
  title: "Register",
  description: "Register for the Southeastern Packaging Summit. Focus on your packaging challenge, or network with southeastern packaging professionals.",
};

export default function RegisterPage() {
  return (
    <>
      <PageHeader
        eyebrow="April 19–20, 2027"
        title="Focus on"
        accent="your challenge."
        lede="Bring a packaging challenge you want to work through, or network with southeastern packaging professionals."
      />
      <div className="mx-auto max-w-6xl px-5 py-20">
        <RegisterWizard />
      </div>
    </>
  );
}
