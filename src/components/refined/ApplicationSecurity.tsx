"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";

type Turnstile = {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  remove(id: string): void;
};
const challenge = () => (window as Window & { turnstile?: Turnstile }).turnstile;

export function ApplicationSecurity({ siteKey, resetKey, onToken, onStatus }: {
  siteKey: string; resetKey: number;
  onToken: Dispatch<SetStateAction<string>>;
  onStatus: Dispatch<SetStateAction<string>>;
}) {
  const [loaded, setLoaded] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const api = challenge();
    const container = root.current;
    if (!api || !container || !loaded || !siteKey) return;
    let size: string | undefined;
    let id: string | null = null;
    const render = () => {
      const next = container.getBoundingClientRect().width < 300 ? "compact" : "flexible";
      if (next === size) return;
      if (id !== null) api.remove(id);
      size = next;
      onToken("");
      id = api.render(container, {
        sitekey: siteKey, action: "awara-application", theme: "dark", size,
        appearance: "interaction-only",
        callback: (token: string) => { onToken(token); onStatus(""); },
        "expired-callback": () => onToken(""),
        "error-callback": () => { onToken(""); onStatus("The security check couldn’t connect. Your answers are still here. Please try again, or email us."); },
      });
    };
    render();
    const observer = new ResizeObserver(render);
    observer.observe(container);
    return () => { observer.disconnect(); if (id !== null) api.remove(id); };
  }, [loaded, siteKey, resetKey, onToken, onStatus]);
  return <>
    {siteKey && <Script id="awara-application-check" src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setLoaded(true)} onError={() => onStatus("The security check couldn’t load. Your answers are still here. Please try again, or email us.")} />}
    <div ref={root} />
  </>;
}
