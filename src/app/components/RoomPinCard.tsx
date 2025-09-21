"use client";

import styles from "./RoomPinCard.module.css";
import RoomQR from "./RoomQR";

export default function RoomPinCard({ pin, url }: { pin: string; url: string }) {
  return (
    <div className={styles.card}>
      <div className={styles.label}>Room PIN</div>
      <div className={styles.pin} style={{ marginBottom: 12 }}>{pin}</div>
      <RoomQR url={url} />
    </div>
  );
}
