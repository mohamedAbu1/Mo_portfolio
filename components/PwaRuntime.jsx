"use client";

import { useEffect } from "react";

export default function PwaRuntime() {
  useEffect(() => {
    if (!("serviceWorker" in window.navigator)) return undefined;
    window.navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
    return undefined;
  }, []);

  return null;
}
