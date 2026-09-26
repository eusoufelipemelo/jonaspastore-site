"use client";

import { useEffect } from "react";
import { CONSENT_EVENT, readConsent } from "./CookieNotice";

/** Pixel do Meta da página original do Doutor das Vendas. */
const PIXEL_ID = "292177963423204";

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; loaded: boolean; version: string; push: unknown };

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

function load() {
  if (window.fbq) return;
  const n = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue.push(args);
  } as Fbq;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  window.fbq = n;
  window._fbq = n;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  window.fbq("init", PIXEL_ID);
  window.fbq("track", "PageView");
}

/** Carrega o Pixel só com o aceite dos cookies de medição (LGPD). */
export function MetaPixel() {
  useEffect(() => {
    if (readConsent() === "all") load();
    const onConsent = (e: Event) => (e as CustomEvent).detail === "all" && load();
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);
  return null;
}
