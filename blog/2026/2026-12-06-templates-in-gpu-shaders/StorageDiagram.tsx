import React, { Fragment } from "react";
import clsx from "clsx";

import styles from "./StorageDiagram.module.css";

// Figure: the places an algorithm's input can live, each with its HLSL spelling and SPIR-V storage class.
// Drawn in HTML so it follows the light/dark theme and wraps on a phone.
// Each name is given in the pieces it may break between, so a narrow card never splits a word.
const sources = [
  { name: "Uniform buffer", hlsl: ["ConstantBuffer", "<T>"], storage: ["Uniform"] },
  { name: "Structured buffer", hlsl: ["RWStructuredBuffer", "<T>"], storage: ["StorageBuffer"] },
  { name: "Buffer device address", hlsl: ["vk::BufferPointer", "<T>"], storage: ["PhysicalStorage", "Buffer"] },
  { name: "Image", hlsl: ["RWTexture2D", "<T>"], storage: ["UniformConstant"] },
  { name: "Workgroup memory", hlsl: ["groupshared ", "T data[N]"], storage: ["Workgroup"] },
];

function Pieces({ pieces }: { pieces: string[] }): JSX.Element {
  return (
    <>
      {pieces.map((piece, i) => (
        <Fragment key={i}>
          {i > 0 && <wbr />}
          {piece}
        </Fragment>
      ))}
    </>
  );
}

export default function StorageDiagram(): JSX.Element {
  return (
    <figure className={clsx("post-figure", styles.st)}>
      <div className={styles.q}>Where does the input data come from?</div>
      <svg
        className={styles.fan}
        viewBox="0 0 100 24"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M50 0V11M9.6 11H90.4M9.6 11V24M29.8 11V24M50 11V24M70.2 11V24M90.4 11V24" />
      </svg>
      <ul className={styles.sources}>
        {sources.map((s) => (
          <li key={s.name}>
            <span className={styles.name}>{s.name}</span>
            <code>
              <Pieces pieces={s.hlsl} />
            </code>
            <span className={styles.storage}>
              <Pieces pieces={s.storage} />
            </span>
          </li>
        ))}
      </ul>
      <figcaption>
        Each one is written differently in HLSL, and is a different storage
        class in SPIR-V.
      </figcaption>
    </figure>
  );
}
