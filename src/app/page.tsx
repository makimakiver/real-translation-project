import Link from "next/link";
import s from "./ui.module.css";

export default function Page() {
  return (
    <main className={s.wrap}>
      <section className={s.hero}>
        <h1 className={s.title}>real-time translation</h1>
        <p className={s.subtitle}>Create a room and share the PIN, or join an existing session to see live captions.</p>
        <div className={s.btnRow}>
          <Link href="/create" className={`${s.btn} ${s.ctaPrimary}`}>Create a room</Link>
          <Link href="/scan" className={`${s.btn} ${s.ctaSecondary}`}>See translation</Link>
        </div>
      </section>
    </main>
  );
}
