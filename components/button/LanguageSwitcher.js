"use client";

import { useState } from "react";
import styles from "./LanguageSwitcher.module.css";

export default function LanguageSwitcher() {
  const [language, setLanguage] = useState("de");

  return (
    <div className={styles.LanguageSwitcher}>
      <span
        className={`${styles.Slider} ${
          language === "fa" ? styles.Fa : styles.De
        }`}
      />

      <button onClick={() => setLanguage("de")}>DE</button>

      <button onClick={() => setLanguage("fa")}>FA</button>
    </div>
  );
}
