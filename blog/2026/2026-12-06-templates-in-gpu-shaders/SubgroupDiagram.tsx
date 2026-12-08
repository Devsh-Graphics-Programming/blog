import React from "react";
import clsx from "clsx";

import styles from "./SubgroupDiagram.module.css";

// Figure: summing a subgroup of 8 invocations, natively or with shuffles.
// Drawn in HTML so it follows the light/dark theme and stacks on a phone.

type Row = { label: string; cells: number[]; done?: boolean; last?: boolean };

const ones = Array<number>(8).fill(1);
const native: Row[] = [
  { label: "value", cells: ones },
  { label: "sum", cells: Array<number>(8).fill(8), done: true },
];
// Each step adds the value of the invocation 1, 2, then 4 places above: after log2(8) = 3 steps
// every invocation holds the sum up to itself, and the last one holds the total.
const portable: Row[] = [
  { label: "value", cells: ones },
  { label: "up 1", cells: [1, 2, 2, 2, 2, 2, 2, 2] },
  { label: "up 2", cells: [1, 2, 3, 4, 4, 4, 4, 4] },
  { label: "up 4", cells: [1, 2, 3, 4, 5, 6, 7, 8], last: true },
  { label: "sum", cells: Array<number>(8).fill(8), done: true },
];

function Lanes({ rows }: { rows: Row[] }): JSX.Element {
  return (
    <div className={styles.lanes}>
      {rows.map((row) => (
        <div
          key={row.label}
          className={clsx(
            styles.row,
            row.done && styles.done,
            row.last && styles.last,
          )}
        >
          <span className={styles.label}>{row.label}</span>
          {row.cells.map((c, i) => (
            <span key={i} className={styles.cell}>
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function SubgroupDiagram(): JSX.Element {
  return (
    <figure className={clsx("post-figure", styles.sg)}>
      <div className={styles.q}>
        <span>GPU supports subgroup arithmetic?</span>
        <code>shaderSubgroupArithmetic</code>
      </div>
      <svg
        className={styles.split}
        viewBox="0 0 100 24"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M50 0V12M25 12H75M25 12V24M75 12V24" />
      </svg>
      <div className={styles.ways}>
        <div className={clsx(styles.way, styles.yes)}>
          <span className={styles.tag}>yes</span>
          <p className={styles.title}>Use it</p>
          <p className={styles.how}>
            <code>subgroupAdd</code>: 1 instruction
          </p>
          <Lanes rows={native} />
        </div>
        <div className={clsx(styles.way, styles.no)}>
          <span className={styles.tag}>no</span>
          <p className={styles.title}>Do it ourselves</p>
          <p className={styles.how}>
            <code>subgroupShuffleUp</code>: log<sub>2</sub>(8) = 3 steps
          </p>
          <Lanes rows={portable} />
        </div>
      </div>
      <figcaption>
        A subgroup of 8 invocations, each holding a 1. Both ways end with the
        sum in every invocation.
      </figcaption>
    </figure>
  );
}
