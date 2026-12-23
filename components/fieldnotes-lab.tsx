"use client";

import { useId, useState } from "react";
import type { ArchitectureDiagram } from "@/lib/content";

type Approval = "pending" | "approve" | "revision" | "reject";

const routes: Record<Approval, string> = {
  pending: "Publishing stays locked until a reviewer responds.",
  approve: "Approval unlocks the publisher, which checks the stored approval again before dispatch.",
  revision: "A revision request returns the draft to revision, then quality review, before another decision.",
  reject: "Rejection ends this workflow without publishing.",
};

export function FieldnotesLab({ diagram }: { diagram: ArchitectureDiagram }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [approval, setApproval] = useState<Approval>("pending");
  const labelId = useId();
  const active = diagram.nodes[activeIndex] ?? diagram.nodes[0];

  if (!active) return null;

  return (
    <div className="fn-lab-console">
      <div className="fn-lab-console-top"><span>BLOGFLOW AI / WORKFLOW EXPLORER</span><span>ILLUSTRATIVE STATES · NO LIVE EXECUTION</span></div>
      <div className="fn-lab-stage-list" role="group" aria-labelledby={labelId}>
        <p id={labelId} className="sr-only">Choose a workflow stage</p>
        {diagram.nodes.map((stage, index) => (
          <button key={stage.id} type="button" className={index === activeIndex ? "is-active" : ""} aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)}>
            <span>{stage.step}</span>{stage.shortLabel}
          </button>
        ))}
      </div>
      <div className="fn-lab-detail" aria-live="polite">
        <div><span className="fn-kicker">{active.step} / {active.layer}</span><h3>{active.label}</h3><p>{active.summary}</p></div>
        <dl><div><dt>INPUT</dt><dd>{active.inputs ?? "See the selected stage description"}</dd></div><div><dt>OUTPUT</dt><dd>{active.outputs ?? "See the selected stage description"}</dd></div></dl>
      </div>
      <div className="fn-lab-decision"><div><span className="fn-kicker">APPROVAL GATE / EXAMPLE DECISION</span><p>Choose a review decision to see the documented route.</p></div><div className="fn-lab-decision-controls" role="group" aria-label="Illustrative approval decision">
        {(["pending", "approve", "revision", "reject"] as const).map((choice) => <button key={choice} type="button" aria-pressed={approval === choice} onClick={() => setApproval(choice)}>{choice === "revision" ? "Request revision" : choice}</button>)}
      </div><strong aria-live="polite">{routes[approval]}</strong></div>
    </div>
  );
}
