"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import s from "../../ui.module.css";
import TranslationBox from "../../components/TranslationBox";
import HomeButton from "../../components/HomeButton";
import styles from "./page.module.css";
export default function Room() {
  const { pin } = useParams<{ pin: string }>();
  const shareUrl = typeof window !== "undefined" ? window.location.href : `https://example.com/room/${pin}`;
  const [recording, setRecording] = useState(false);

  function handleRecordClick() {
    setRecording((r) => !r);
    // TODO: hook up MediaRecorder/mic capture here
  }

  return (
    <main className={s.wrap}>
      <div className={s.right} style={{ marginBottom: 8 }}>
        <HomeButton />
      </div>
      <div className={s.header}>
        <div>
          <div className={s.label}>Room PIN:</div>
          <div className={s.pin}>{pin}</div>
        </div>
        <div className={s.right}>
          <button className={s.btn} onClick={() => window.open(shareUrl, "_blank")}>QR</button>
        </div>
      </div>

      <div className={`${s.grid}`}>
        <TranslationBox />
      </div>
      <div className={styles.center}>  
        <button className={s.btn} onClick={handleRecordClick} aria-pressed={recording}>
          {recording ? "Stop Recording" : "Start Recording"}
        </button>
      </div>
    </main>
  );
}
