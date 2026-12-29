"use client";
import NextLink from "next/link";
import { scrollToY } from "@/components/MotionRoot";
import { usePageTransition } from "./PageTransitions";
import type { ComponentProps } from "react";

export default function TransitionLink({
  onNavigate,
  onClick,
  ...props
}: ComponentProps<typeof NextLink>) {
  const navigate = usePageTransition();
  return (
    <NextLink
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.currentTarget.target === "_blank" ||
          event.currentTarget.hasAttribute("download") ||
          typeof props.href !== "string" ||
          props.scroll === false
        )
          return;
        const next = new URL(props.href, location.href);
        if (
          next.origin === location.origin &&
          next.pathname === location.pathname &&
          next.search === location.search &&
          !next.hash
        ) {
          event.preventDefault();
          scrollToY(0, document.documentElement.dataset.motion === "reduced");
        }
      }}
      onNavigate={(event) => {
        if (onNavigate) {
          onNavigate(event);
          return;
        }
        if (!navigate || typeof props.href !== "string") return;
        const next = new URL(props.href, location.href);
        // Hashes, query changes, downloads, and modified clicks retain native behavior.
        if (
          next.origin !== location.origin ||
          next.pathname === location.pathname
        )
          return;
        event.preventDefault();
        navigate(next.pathname + next.search + next.hash, {
          replace: props.replace,
          scroll: props.scroll,
        });
      }}
    />
  );
}
