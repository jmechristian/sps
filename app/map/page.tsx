import Link from "next/link";
import { BrandMapSection } from "@/components/BrandMapSection";
import { CheckList, Eyebrow } from "@/components/Blocks";
import { PageHeader } from "@/components/PageHeader";
import { getBrandMap } from "@/lib/brand-map";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Regional map",
  description: "Search packaging companies and cities across the Southeast.",
  path: "/map",
});

export default async function MapPage() {
  const places = await getBrandMap();
  const names = new Set(places.flatMap((place) => place.brands.map((brand) => brand.name))).size;
  const states = new Set(places.map((place) => place.region).filter(Boolean)).size;

  return (
    <>
      <PageHeader
        eyebrow="Regional company map"
        title={
          <>
            A region full
            <br />
            of possibilities.
          </>
        }
        lede="Explore the companies and cities that make the region a compelling place to talk packaging. Discover the original SPS map listings, and see how Clemson connects to the wider manufacturing landscape."
        extra={
          <div className="map-intro-stats">
            <div>
              <strong>{names || 253}</strong>
              <span>Company names</span>
            </div>
            <div>
              <strong>{places.length || 112}</strong>
              <span>Mapped locations</span>
            </div>
            <div>
              <strong>{states || 10}</strong>
              <span>States represented</span>
            </div>
          </div>
        }
      />
      <section className="section" style={{ paddingTop: 35 }}>
        <div className="wrap">
          <BrandMapSection places={places} />
          <p className="small text-muted" style={{ marginTop: 18 }}>
            Company names and city-level locations come from the SPS regional map. Listings do not indicate summit attendance or supplier qualification.
          </p>
        </div>
      </section>
      <section className="section mint">
        <div className="wrap grid-2">
          <div>
            <Eyebrow>Turn discovery into a conversation</Eyebrow>
            <h2>
              Start with a company.
              <br />
              Get specific about the need.
            </h2>
            <p className="lead">Use the map to explore regional businesses, then focus your summit conversations on the materials, processes, technologies, and expertise your project needs.</p>
            <div className="actions">
              <Link href="/suppliers" className="btn btn-dark">
                Explore packaging capabilities
              </Link>
              <Link href="/people" className="btn btn-outline">
                Plan relevant connections
              </Link>
            </div>
          </div>
          <div className="travel-box">
            <h3>Make the connection useful.</h3>
            <CheckList
              items={[
                "What packaging system are you trying to improve?",
                "Which material, process, or technology could help?",
                "Who has the expertise or capability to take the next step?",
              ]}
            />
            <Link href="/my-summit" className="text-link">
              Add questions to my summit plan
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
