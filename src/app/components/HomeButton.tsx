"use client";

import Link from "next/link";
import styles from "./HomeButton.module.css";
import { FaArrowLeft } from "react-icons/fa";
export default function HomeButton({ className = "" }: { className?: string }) {
  const cls = `${styles.button}${className ? " " + className : ""}`;
  return (
    <Link href="/" className={cls} aria-label="Go to homepage">
      <div className={styles.buttonContainer}>
        <FaArrowLeft />
        Home
      </div>
    </Link>
  );
}
