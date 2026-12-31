import Shell from "@/components/Shell";
import ContactBody from "@/content/ContactBody";
import { JsonLd } from "@/components/ui";
import { buildMetadata, graph, webpage, breadcrumb } from "@/lib/seo";

const title = "Contact TELES ADS | Send a Telegram Campaign Brief";
const description = "Send a campaign brief to TELES ADS: niche, destination link, target countries, objective and budget. Packages from $359. Reply via Telegram or email.";
export const metadata = buildMetadata({ path: "/contact", title, description });

export default function Contact() {
  return (
    <Shell page="seo" path="/contact/">
      <JsonLd data={graph(webpage("/contact", title, description, "ContactPage"), breadcrumb([["Home", "/"], ["Contact", "/contact"]]))} />
      <ContactBody />
    </Shell>
  );
}
