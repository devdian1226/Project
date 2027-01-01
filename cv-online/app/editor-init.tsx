"use client";

import { useEffect } from "react";

export default function EditorInit() {
  useEffect(() => {
    // The editor is browser-only: it accesses the DOM and browser storage.
    void import("./cv-editor");
  }, []);
  return null;
}
