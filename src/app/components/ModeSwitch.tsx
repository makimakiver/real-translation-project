"use client";

import React from "react";
import s from "./ModeSwitch.module.css";

export type Mode = "camera" | "enter";

type Props = {
  value?: Mode;                    // controlled
  defaultValue?: Mode;             // uncontrolled
  onChange?: (m: Mode) => void;
  labels?: { camera?: string; enter?: string };
  className?: string;
};

export default function ModeSwitch({
  value,
  defaultValue = "camera",
  onChange,
  labels,
  className,
}: Props) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState<Mode>(defaultValue);
  const mode = (isControlled ? value : internal) as Mode;

  const setMode = (m: Mode) => {
    if (!isControlled) setInternal(m);
    onChange?.(m);
  };

  const handleKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setMode(mode === "camera" ? "enter" : "camera");
    }
  };

  return (
    <div
      className={`${s.seg} ${className ?? ""}`}
      role="tablist"
      aria-label="Scan mode"
      onKeyDown={handleKey}
      data-mode={mode}
    >
      <span className={s.pill} aria-hidden />
      <button
        type="button"
        role="tab"
        aria-selected={mode === "camera"}
        className={`${s.btn} ${mode === "camera" ? s.active : ""}`}
        onClick={() => setMode("camera")}
      >
        {labels?.camera ?? "camera"}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === "enter"}
        className={`${s.btn} ${mode === "enter" ? s.active : ""}`}
        onClick={() => setMode("enter")}
      >
        {labels?.enter ?? "Enter Id"}
      </button>
    </div>
  );
}
