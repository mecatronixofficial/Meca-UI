import BrandLoader from "../../../components/animations/BrandLoader";

/**
 * Shown while a visitor's generated website is fetched (this route renders on demand).
 * Deliberately not at the app root: a root loading boundary makes every statically built page
 * ship its content out of order (hidden until the whole document has loaded), which delays
 * the first paint and shifts the footer once the content swaps in.
 */
export default function Loading() {
  return <BrandLoader />;
}
