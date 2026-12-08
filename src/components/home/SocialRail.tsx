import { whatsappLink } from "../../lib/site-contact";
import { getSiteContact } from "../../lib/site-contact.server";
import { SocialDock, type SocialDockLink } from "./SocialDock";

/** Social profiles plus WhatsApp, docked on the edge of the home page (see SocialDock). */
export async function SocialRail() {
  // Managed in the admin panel (Contact details), same source as the footer
  const contact = await getSiteContact();
  const links: SocialDockLink[] = [
    ...(contact.whatsapp ? [{ key: "whatsapp" as const, label: "WhatsApp", href: whatsappLink(contact) }] : []),
    ...contact.socialLinks,
  ];
  if (links.length === 0) return null;

  return <SocialDock links={links} />;
}
