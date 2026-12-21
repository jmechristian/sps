import Link from "next/link";

export function ClosingCta({
  title = "Your packaging challenge belongs here.",
  body = "Bring the package you want to improve. Find the expertise, capabilities, and next steps to move it forward.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="section dark wide-cta">
      <div className="wrap">
        <div>
          <div className="eyebrow light">April 19–20 · Clemson, SC</div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="actions">
          <Link href="/register" className="btn btn-primary">
            Register · $799
          </Link>
          <Link href="/workshops" className="btn btn-outline">
            Explore workshops
          </Link>
        </div>
      </div>
    </section>
  );
}
