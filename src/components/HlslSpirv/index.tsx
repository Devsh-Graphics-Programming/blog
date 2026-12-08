import React, { useEffect, useRef } from "react";

import "./styles.css";

type Props = {
  /** An example fragment, imported with `import x from './examples/x.html?raw'`. */
  html: string;
};

/**
 * Side-by-side HLSL / SPIR-V example (or a block of wrong/right verdicts),
 * authored as an HTML fragment in the post's examples/ folder.
 *
 * Hovering or focusing a SPIR-V piece (.hov[data-k]) lights up every piece
 * with the same key; the "Try it out" link opens Compiler Explorer with the
 * fragment's .full-src: godbolt.org and DXC trunk, or the instance and
 * compiler named in data-ce / data-compiler.
 */
export default function HlslSpirv({ html }: Props): JSX.Element {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const cleanups: Array<() => void> = [];

    root
      .querySelectorAll<HTMLElement>(":is(.example, .callout)")
      .forEach((fig) => {
        const setOn = (key: string, on: boolean) =>
          fig
            .querySelectorAll(`[data-k="${key}"]`)
            .forEach((el) => el.classList.toggle("on", on));
        const handler = (on: boolean) => (e: Event) => {
          const el = (e.target as Element).closest(".hov[data-k]");
          if (el && fig.contains(el)) setOn(el.getAttribute("data-k")!, on);
        };
        const listeners: Array<[string, EventListener]> = [
          ["mouseover", handler(true)],
          ["mouseout", handler(false)],
          ["focusin", handler(true)],
          ["focusout", handler(false)],
        ];
        listeners.forEach(([type, fn]) => fig.addEventListener(type, fn));
        cleanups.push(() =>
          listeners.forEach(([type, fn]) => fig.removeEventListener(type, fn)),
        );

        // Compiler Explorer link carrying this example's full source and flags.
        const src = fig.querySelector(".full-src");
        const link = fig.querySelector<HTMLAnchorElement>(".try-link");
        if (!src || !link) return;
        try {
          const state = {
            sessions: [
              {
                id: 1,
                language: "hlsl",
                source: (src.textContent ?? "").replace(/^\n/, ""),
                compilers: [
                  {
                    id: fig.getAttribute("data-compiler") ?? "dxc_trunk",
                    options: fig.getAttribute("data-flags") ?? "",
                  },
                ],
              },
            ],
          };
          let bin = "";
          new TextEncoder()
            .encode(JSON.stringify(state))
            .forEach((b) => (bin += String.fromCharCode(b)));
          link.href =
            (fig.getAttribute("data-ce") ?? "https://godbolt.org") +
            "/clientstate/" +
            btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
        } catch {
          // Keep the plain link to the Compiler Explorer that the fragment already has.
        }
      });

    return () => cleanups.forEach((fn) => fn());
  }, [html]);

  return (
    <div ref={ref} className="spv" dangerouslySetInnerHTML={{ __html: html }} />
  );
}
