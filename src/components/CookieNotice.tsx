"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export const CONSENT_KEY = "jonaspastore-cookies";
export const CONSENT_EVENT = "jonaspastore:consent";

/** "all" = aceitou os cookies de medição (Pixel do Meta); "necessary" = só os necessários. */
export type Consent = "all" | "necessary";

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "all" || v === "necessary" ? v : null;
  } catch {
    return null;
  }
}

/**
 * Aviso de cookies. O site só usa cookies de medição (Pixel do Meta) na página do Doutor das
 * Vendas, e só depois do aceite. Escolher "Só os necessários" mantém o Pixel desligado.
 */
export function CookieNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (readConsent()) return;
    const t = setTimeout(() => setShow(true), 1600);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  function choose(value: Consent) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {}
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
    setShow(false);
  }

  return (
    <div
      role="region"
      aria-label="Aviso sobre cookies"
      className="rise-in fixed bottom-4 left-4 right-4 z-50 max-w-md rounded-[14px] border border-white/10 bg-[#111]/95 p-5 text-ink shadow-[0_24px_48px_-20px_rgb(0_0_0/0.9)] backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto"
    >
      <p className="text-[0.92rem] leading-relaxed text-ink/85">
        Usamos cookies para o site funcionar e, se você permitir, para medir os resultados das nossas campanhas. Saiba mais na{" "}
        <Link href="/politica-de-cookies" className="link text-ink">
          Política de Cookies
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => choose("all")} className="btn btn-primary min-h-10 px-5 text-[0.9rem]">
          Aceitar todos
        </button>
        <button type="button" onClick={() => choose("necessary")} className="btn btn-secondary min-h-10 px-5 text-[0.9rem]">
          Só os necessários
        </button>
      </div>
    </div>
  );
}
