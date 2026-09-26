"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Páginas com identidade própria: sem o cabeçalho e o rodapé do site (a landing do Doutor das Vendas). */
const BARE = ["/doutor-das-vendas"];

/** Esconde o "cromo" do site (cabeçalho e rodapé) nas páginas de BARE. */
export function ChromeGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (BARE.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
  return <>{children}</>;
}
