import { breadcrumbJsonLd, type Crumb } from "../../lib/seo";
import JsonLd from "../seo/JsonLd";

/**
 * Breadcrumb structured data (BreadcrumbList: Home > ...crumbs) for search results.
 * Pages no longer show a visible "Home / Page" trail; the header navigation covers that,
 * so this renders only the JSON-LD and takes no space in the layout.
 */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return <JsonLd data={breadcrumbJsonLd(crumbs)} />;
}
