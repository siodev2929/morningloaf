"use client";

import { useEffect, useRef, useState } from "react";

const LABEL = "주소 복사";
const DONE = "복사했어요";
const FAIL = "복사하지 못했어요";

export function CopyAddress({ address }: { address: string }) {
  const [label, setLabel] = useState(LABEL);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const show = (text: string) => {
    setLabel(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLabel(LABEL), 2000);
  };

  const copy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(address);
      show(DONE);
    } catch {
      show(FAIL);
    }
  };

  return (
    <button type="button" className="copy" onClick={copy}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
