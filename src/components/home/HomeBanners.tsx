import { getBanners } from "../../lib/content";
import { BannerDrawer } from "./BannerDrawer";

/** Banners from the admin panel, behind a tab on the left edge. Nothing renders when there are none. */
export async function HomeBanners() {
  const banners = await getBanners();
  return banners.length ? <BannerDrawer banners={banners} /> : null;
}
