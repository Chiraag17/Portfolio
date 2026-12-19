"use client";

import { useId, useRef, useState } from "react";
import { ArrowDown, ArrowRight, CornerDownLeft, ShieldCheck } from "lucide-react";
import type { ArchitectureDiagram } from "@/lib/content";

type ArchitectureDiagramProps = {
  diagram: ArchitectureDiagram;
};

export function ArchitectureDiagramView({ diagram }: ArchitectureDiagramProps) {
  const baseId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeNode = diagram.nodes[activeIndex] ?? diagram.nodes[0];

  if (!activeNode) return null;

  function focusIndex(nextIndex: number) {
    const count = diagram.nodes.length;
    const bounded = ((nextIndex % count) + count) % count;
    setActiveIndex(bounded);
    tabRefs.current[bounded]?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        focusIndex(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        focusIndex(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusIndex(0);
        break;
      case "End":
        event.preventDefault();
        focusIndex(diagram.nodes.length - 1);
        break;
    }
  }

  const panelId = `${baseId}-panel`;

  return (
    <div className="arch-diagram" data-layout={diagram.layout}>
      <div className="arch-header">
        <h3 className="arch-title">{diagram.title}</h3>
        <p className="arch-caption">{diagram.caption}</p>
      </div>

      <div
        className={diagram.layout === "flow" ? "arch-nodes arch-nodes-flow" : "arch-nodes arch-nodes-layered"}
        role="tablist"
        aria-label={diagram.title}
        aria-orientation={diagram.layout === "flow" ? "horizontal" : "vertical"}
      >
        {diagram.nodes.map((node, index) => {
          const isSelected = index === activeIndex;
          const tabId = `${baseId}-tab-${node.id}`;
          return (
            <div className="arch-node-slot" key={node.id}>
              <button
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                className={[
                  "arch-node",
                  isSelected ? "is-selected" : "",
                  node.accent === "gate" ? "is-gate" : "",
                  node.accent === "branch" ? "is-branch" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span className="arch-node-top mono">
                  <span>{node.step}</span>
                  {node.accent === "gate" ? (
                    <span className="arch-node-flag">
                      <ShieldCheck size={12} aria-hidden="true" /> Gate
                    </span>
                  ) : node.accent === "branch" ? (
                    <span className="arch-node-flag">
                      <CornerDownLeft size={12} aria-hidden="true" /> Loop
                    </span>
                  ) : null}
                </span>
                <span className="arch-node-label">{node.shortLabel}</span>
                {diagram.layout === "layered" ? (
                  <span className="arch-node-sub">{node.layer}</span>
                ) : null}
              </button>
              {index < diagram.nodes.length - 1 ? (
                <span className="arch-connector" aria-hidden="true">
                  {diagram.layout === "flow" ? (
                    <>
                      <ArrowRight className="arch-connector-h" size={14} />
                      <ArrowDown className="arch-connector-v" size={14} />
                    </>
                  ) : (
                    <ArrowDown size={14} />
                  )}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      {diagram.branches && diagram.branches.length > 0 ? (
        <ul className="arch-branches" aria-label="Conditional transitions">
          {diagram.branches.map((branch) => (
            <li key={`${branch.from}-${branch.to}`}>
              <span className="mono arch-branch-edge">
                {branch.from} → {branch.to}
              </span>
              <span>{branch.condition}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeNode.id}`}
        tabIndex={0}
        className="arch-detail"
      >
        <div className="arch-detail-body" key={activeNode.id}>
          <div className="arch-detail-header">
            <span className="mono arch-detail-meta">
              {activeNode.step} · {activeNode.layer}
            </span>
            <h4>{activeNode.label}</h4>
          </div>
          <p className="arch-detail-summary">{activeNode.summary}</p>
          {activeNode.inputs || activeNode.outputs ? (
            <dl className="arch-detail-io">
              {activeNode.inputs ? (
                <div>
                  <dt className="mono">Inputs</dt>
                  <dd>{activeNode.inputs}</dd>
                </div>
              ) : null}
              {activeNode.outputs ? (
                <div>
                  <dt className="mono">Outputs</dt>
                  <dd>{activeNode.outputs}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
          {activeNode.technologies.length > 0 ? (
            <div className="arch-detail-tech">
              <span className="mono">Components</span>
              <p>{activeNode.technologies.join(" · ")}</p>
            </div>
          ) : null}
          {activeNode.note ? (
            <p className="arch-detail-note">{activeNode.note}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
