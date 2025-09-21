"use client";

import { useState } from "react";
import s from "./TranslationBox.module.css";
import { IoMdPeople } from "react-icons/io";
export default function TranslationBox() {
  const [lang, setLang] = useState("language");
  return (
    <div className={s.card}>
      <div className={s.right} style={{ marginBottom: 8 }}>
        <div className={s.badge} title="participants">
            <IoMdPeople />
            20
        </div>
        <select className={s.input} style={{ width: 160 }} value={lang} onChange={e => setLang(e.target.value)}>
          <option value="language">language</option>
          <option value="en">English</option>
          <option value="ja">Japanese</option>
          <option value="zh">Chinese</option>
          <option value="es">Spanish</option>
        </select>
      </div>
      <div className={s.box}>translation component</div>
    </div>
  );
}
