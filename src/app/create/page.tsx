"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import s from "../ui.module.css";

function makePin() {
  // XXX XXX style
  const n = crypto.getRandomValues(new Uint8Array(6)).map(b => (b % 10));
  return `${n[0]}${n[1]}${n[2]} ${n[3]}${n[4]}${n[5]}`;
}

export default function Create() {
  const r = useRouter();
  useEffect(() => {
    const pin = makePin();
    r.replace(`/speaker/${encodeURIComponent(pin)}`);
  }, [r]);

  return (
    <main className={s.wrap}>
      <h1 className={s.h1}>creating room…</h1>
      <div className={s.box}>Generating PIN and redirecting</div>
    </main>
  );
}
