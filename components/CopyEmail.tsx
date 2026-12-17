"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Copy failed");
    }
    setTimeout(() => setLabel("Copy email"), 2000);
  }

  return (
    <button type="button" className="btn ghost" onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
