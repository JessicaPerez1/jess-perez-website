"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../app/layout.module.css";

export default function SiteName() {
  const pathname = usePathname();
  const isAboutPage = pathname === "/about";

  return (
    <Link
      href="/about"
      className={`${styles.name} ${styles.siteName}${isAboutPage ? ` ${styles.siteNameActive}` : ""}`}
      aria-current={isAboutPage ? "page" : undefined}
    >
      Jessica Perez-Jacob
    </Link>
  );
}
