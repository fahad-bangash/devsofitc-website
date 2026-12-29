"use client";

import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};
const currentYear = () => new Date().getFullYear();

/**
 * Current year, always automatic: the visitor's browser sets it, so it changes on
 * January 1 even if the site has not been rebuilt. `builtIn` is only the first paint.
 */
export function CopyrightYear({ builtIn }: { builtIn: number }) {
  return <>{useSyncExternalStore(noSubscribe, currentYear, () => builtIn)}</>;
}
