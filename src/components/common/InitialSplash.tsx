"use client";

import { useEffect, useState } from "react";
import { HelloLoader } from "./HelloLoader";

export function InitialSplash({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => {
      setShowSplash(false);
    }, 1200);
    return () => clearTimeout(id);
  }, []);

  return (
    <>
      {children}
      {showSplash && <HelloLoader />}
    </>
  );
}
