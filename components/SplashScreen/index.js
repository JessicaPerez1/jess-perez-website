"use client";

import { useEffect, useState } from "react";
import styles from "./splashScreen.module.css";

const DISPLAY_DURATION_MS = 1800;
const EXIT_DURATION_MS = 450;

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(
      () => setIsExiting(true),
      DISPLAY_DURATION_MS,
    );
    const removeTimer = window.setTimeout(
      () => setIsVisible(false),
      DISPLAY_DURATION_MS + EXIT_DURATION_MS,
    );

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`${styles.containerOuter} ${isExiting ? styles.exiting : ""}`}
      aria-hidden="true"
    >
      <p className={styles.glitch}>
        <span>Jessica Perez-Jacob</span>
        Jessica Perez-Jacob
        <span>Jessica Perez-Jacob</span>
      </p>
    </div>
  );
}
