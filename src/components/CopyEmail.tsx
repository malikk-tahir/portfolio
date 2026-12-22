"use client";

import { useState } from "react";
import { site } from "@/data/site";

export default function CopyEmail() {
  const [label, setLabel] = useState("Copy email");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setLabel("Copied");
    } catch {
      setLabel("Couldn't copy");
    }
    setTimeout(() => setLabel("Copy email"), 2200);
  };
  return (
    <button type="button" onClick={copy} className="pill min-w-36 bg-lime text-ink hover:bg-paper">
      <span aria-live="polite">{label}</span>
    </button>
  );
}
