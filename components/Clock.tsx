"use client";

import dayjs from "dayjs";
import { useSyncExternalStore } from "react";

const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
};

/** Ticks with the visitor's own clock; empty in the prerendered HTML so it never shows the build time. */
const Clock = ({ format = "ddd MMM D HH:mm" }: { format?: string }) => {
  const now = useSyncExternalStore(
    subscribe,
    () => dayjs().format(format),
    () => "",
  );
  return <time suppressHydrationWarning>{now}</time>;
};

export default Clock;
