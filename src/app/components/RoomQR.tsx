"use client";

import { useMemo } from "react";
import styles from "./RoomQR.module.css";

/** Placeholder box. Swap with a real QR (e.g. `qrcode` package) later. */
export default function RoomQR({ url }: { url: string }) {
  const short = useMemo(() => url.replace(/^https?:\/\//, ""), [url]);
  return (
    <div className={styles.box}>
      <div>
        <div style={{ fontSize: 12, opacity: 0.6, marginBottom: 6 }}>QR</div>
        <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", textAlign:"center" }}>
          {short}
        </div>
      </div>
    </div>
  );
}
