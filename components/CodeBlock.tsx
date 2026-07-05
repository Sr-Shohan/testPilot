"use client";

import { useEffect } from "react";

/**
 * Enhances server-rendered markdown code blocks with a hover "Copy" button.
 * The markdown HTML is injected via dangerouslySetInnerHTML, so we attach the
 * buttons on the client after mount. Scoped to the given container selector.
 */
export default function CodeBlock({
  containerSelector = "[data-prose]",
}: {
  containerSelector?: string;
}) {
  useEffect(() => {
    const container = document.querySelector<HTMLElement>(containerSelector);
    if (!container) return;

    const blocks = Array.from(container.querySelectorAll("pre"));
    const cleanups: Array<() => void> = [];

    for (const pre of blocks) {
      if (pre.querySelector(".code-copy-btn")) continue;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "code-copy-btn";
      button.textContent = "Copy";
      button.setAttribute("aria-label", "Copy code to clipboard");

      const onClick = async () => {
        const code = pre.querySelector("code")?.innerText ?? pre.innerText;
        try {
          await navigator.clipboard.writeText(code);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = code;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        button.textContent = "Copied!";
        button.classList.add("copied");
        window.setTimeout(() => {
          button.textContent = "Copy";
          button.classList.remove("copied");
        }, 2000);
      };

      button.addEventListener("click", onClick);
      pre.appendChild(button);
      cleanups.push(() => {
        button.removeEventListener("click", onClick);
        button.remove();
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [containerSelector]);

  return null;
}
