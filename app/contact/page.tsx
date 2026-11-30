import type { Metadata } from "next";
import InquiryForm from "@/components/site/InquiryForm";
import { contact } from "@/content/site";
import { INTEREST_GROUPS, isValidInterest, TIMELINES } from "@/lib/inquiry-options";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta(
  "Contact EMOQA | Discuss a Product, AI, Hardware or Software Project",
  "Tell EMOQA what you want to build. Inquire about kiosks, AI systems, custom software, hardware engineering or a complete turnkey solution.",
  "/contact/",
);

const MODULES: Record<string, string> = { vitals: "Vitals", poct: "Point-of-care testing", vision: "Vision", telemedicine: "Telemedicine", custom: "Custom module" };

type Props = { searchParams: Promise<{ interest?: string | string[]; modules?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const { interest, modules } = await searchParams;
  const chosen = typeof interest === "string" && isValidInterest(interest) ? interest : "";
  const names = typeof modules === "string" ? modules.split(",").map((m) => MODULES[m]).filter(Boolean) : [];

  return (
    <section className="contact">
      <div className="wrap contact-grid">
        <div>
          <h1>Tell us what you want to build.</h1>
          <p className="lead">An idea, a problem, a device or a specification. Share what you have and we will take it from there.</p>
          <dl className="contact-info">
            <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            <div><dt>Phone</dt><dd><a href={contact.phoneHref}>{contact.phone}</a></dd></div>
            <div><dt>WhatsApp</dt><dd><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Start a chat</a></dd></div>
            <div><dt>Address</dt><dd>{contact.company}<br />{contact.address.map((l) => <span key={l}>{l}<br /></span>)}</dd></div>
          </dl>
        </div>
        <InquiryForm
          key={`${chosen}-${names.join()}`}
          groups={INTEREST_GROUPS}
          timelines={TIMELINES}
          interest={chosen}
          requirements={names.length ? `Kiosk configuration: core kiosk with ${names.join(", ")}.\n\n` : ""}
          email={contact.email}
          whatsapp={contact.whatsapp}
        />
      </div>
    </section>
  );
}
