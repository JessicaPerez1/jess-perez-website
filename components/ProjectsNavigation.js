"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../app/layout.module.css";

export default function ProjectsNavigation() {
  const pathname = usePathname();
  const isActive = pathname === "/projects";

  return (
    <nav className={styles.navigation} aria-label="Main navigation">
      <Link
        className={`${styles.projectsLink}${isActive ? ` ${styles.projectsLinkActive}` : ""}`}
        href="/projects"
        aria-current={isActive ? "page" : undefined}
      >
        Projects
      </Link>
    </nav>
  );
}
