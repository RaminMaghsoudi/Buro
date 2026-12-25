"use client";

import { useEffect, useState } from "react";
import styles from "./GlobalLoading.module.css";

export default function GlobalLoading() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => {
      setLoading(false);
    };

    if (document.readyState === "complete") {
      setLoading(false);
    } else {
      window.addEventListener("load", handleLoad);

      return () => {
        window.removeEventListener("load", handleLoad);
      };
    }
  }, []);

  if (!loading) return null;

  return (
    <div className={styles.loader}>
      <div className={styles.spinner}></div>
      <p>Laden...</p>
    </div>
  );
}
