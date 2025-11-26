"use client";
import { useEffect, useState } from "react";
import Features from "./Features";

export default function FeaturesWrapper() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Prevent layout shift — keep reserved height!!
  if (!mounted) {
    return  null
  }

  return <Features />;
}
