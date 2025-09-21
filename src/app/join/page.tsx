"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import s from "../ui.module.css";

export default function Join() {
  const r = useRouter();
  const q = useSearchParams();
  const [pin, setPin] = useState("");

  useEffect(() => {
    const pre = q.get("room");
    if (pre) setPin(pre);
  }, [q]);

  return (
    <main className={s.wrap}>
      <div className={s.header}>
        <div className={s.tabs}>
          <button className={`${s.tab} ${s.tabActive}`}>camera</button>
          <button className={s.tab}>Enter Id</button>
        </div>
      </div>

      <div className={s.card}>
        <div className={s.label}>Enter PIN</div>
        <input className={s.input} placeholder="XXX XXX" value={pin} onChange={e => setPin(e.target.value)} />
        <div style={{ height: 10 }} />
        <button className={`${s.btn} ${s.btnPrimary}`} onClick={() => r.push(`/room/${encodeURIComponent(pin)}`)}>Join</button>
      </div>
    </main>
  );
}
