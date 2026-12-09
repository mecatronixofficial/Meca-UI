import Image from "next/image";
import { site } from "../../lib/site";
import styles from "./page-loader.module.css";

/** Route loading screen (e.g. preview/[id]/loading.tsx): the logo inside a spinning ring. */
export default function BrandLoader() {
  return (
    <div className={styles.loader} role="status" aria-label="Loading Mecatronix">
      <div className={styles.mark}>
        <span className={styles.ring} />
        <Image src={site.logo} alt="" width={site.logoWidth} height={site.logoHeight} sizes="40px" className={styles.logo} />
      </div>
    </div>
  );
}
