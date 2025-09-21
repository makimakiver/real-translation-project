"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CameraPreview.module.css";

export default function CameraPreview() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream;
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch (e: any) {
        setErr(e?.message ?? "camera error");
      }
    })();
    return () => stream && stream.getTracks().forEach(t => t.stop());
  }, []);

  return (
    <div className={styles.container}>
      {err ? (
        <span>{err}</span>
      ) : (
        <>
          <video ref={videoRef} muted playsInline style={{ width: "100%" }} />
          <div className="absolute inset-4 rounded-xl border border-[color:rgba(0,240,255,.5)] shadow-[0_0_20px_rgba(0,240,255,.3)] pointer-events-none" />
          <div className="absolute left-6 right-6 top-0 h-0.5 bg-[var(--neon)] shadow-[0_0_10px_rgba(0,240,255,.8)] animate-[scan_3s_linear_infinite]" />
        </>
      )}
    </div>
  );
}
