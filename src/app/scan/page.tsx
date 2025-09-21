"use client";

import { useState } from "react";
import Link from "next/link";
import s from "../ui.module.css";
import CameraPreview from "../components/CameraPreview";
import HomeButton from "../components/HomeButton";
import ModeSwitch from "../components/ModeSwitch";
import styles from "./page.module.css";
export default function Scan() {
  const [tab, setTab] = useState<"camera" | "enter">("camera");
  const [roomId, setRoomId] = useState("");

  return (
    <main className={s.wrap}>
      <div className={s.right} style={{ marginBottom: 8 }}>
        <HomeButton />
      </div>
      <div className={s.header2}>
        <div className={s.tabs}>
          <ModeSwitch value={tab} onChange={setTab} />
        </div>
      </div>

      {tab === "camera" ? (
        <CameraPreview />
      ) : (
        <div className={s.card }>
          <div className={styles.center}>
            <input className={s.input} placeholder="enter room id" value={roomId} onChange={e => setRoomId(e.target.value)} />
          </div>
          <div style={{ height: 10 }} />
          <Link href={`/room/${encodeURIComponent(roomId)}`} className={`${s.btn} ${s.btnPrimary} ${styles.center}` }>Continue</Link>
        </div>
      )}
    </main>
  );
}
