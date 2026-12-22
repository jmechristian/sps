import { PageHeader } from "@/components/PageHeader";
import { RegisterWizard } from "@/components/RegisterWizard";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Register",
  description: "Register for the Southeastern Packaging Summit. Focus on your packaging challenge, or network with southeastern packaging professionals.",
  path: "/register",
});

export default function RegisterPage() {
  return (
    <>
      <PageHeader
        eyebrow="Register"
        title={
          <>
            Start with
            <br />
            your packaging goal.
          </>
        }
        lede="Tell us what you want to improve and which capabilities you want to explore. The registration experience should help make your time at the summit relevant."
      />
      <section className="section">
        <div className="wrap">
          <RegisterWizard />
        </div>
      </section>
    </>
  );
}
