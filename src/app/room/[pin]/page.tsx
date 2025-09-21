"use client";

import { useParams } from "next/navigation";
import s from "../../ui.module.css";
import TranslationBox from "../../components/TranslationBox";
import HomeButton from "../../components/HomeButton";
import RoomPinCard from "../../components/RoomPinCard";

export default function Room() {
  const { pin } = useParams<{ pin: string }>();
  const shareUrl = typeof window !== "undefined" ? window.location.href : `https://example.com/room/${pin}`;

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
        <button className={s.btn} onClick={() => window.open(shareUrl, "_blank")}>QR</button>
      </div>

      <div className={`${s.grid}`}>
        <TranslationBox />
      </div>
    </main>
  );
}
