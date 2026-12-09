import styles from "./page-loader.module.css";

/**
 * First-load indicator: a thin red line that runs across the top of the screen and fades.
 * Pure CSS on the server-rendered page: no JavaScript, no images, and it never covers the
 * content, so it doesn't delay the first paint or Largest Contentful Paint.
 */
export default function PageLoader() {
  return <div aria-hidden className={styles.bar} />;
}
