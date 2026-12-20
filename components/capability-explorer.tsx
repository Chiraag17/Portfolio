"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ExpertiseGroup } from "@/lib/content";

type CapabilityExplorerProps = {
  groups: ExpertiseGroup[];
};

export function CapabilityExplorer({ groups }: CapabilityExplorerProps) {
  const baseId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = groups[activeIndex] ?? groups[0];

  if (!active) return null;

  function moveFocus(nextIndex: number) {
    const count = groups.length;
    const bounded = ((nextIndex % count) + count) % count;
    setActiveIndex(bounded);
    tabRefs.current[bounded]?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        moveFocus(index + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        moveFocus(index - 1);
        break;
      case "Home":
        event.preventDefault();
        moveFocus(0);
        break;
      case "End":
        event.preventDefault();
        moveFocus(groups.length - 1);
        break;
    }
  }

  const panelId = `${baseId}-panel`;

  return (
    <div className="capability-explorer">
      <div className="capability-rail">
        <div className="capability-intro">
          <h2>Capabilities</h2>
          <p>
            Select a focus area to see the tools used in practice and jump straight to the projects
            built with them.
          </p>
        </div>

        <div
          className="capability-tabs"
          role="tablist"
          aria-label="Capability domains"
          aria-orientation="vertical"
        >
          {groups.map((group, index) => {
            const isSelected = index === activeIndex;
            const tabId = `${baseId}-tab-${index}`;
            return (
              <button
                key={group.title}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                className={isSelected ? "capability-tab is-selected" : "capability-tab"}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span className="capability-tab-label">{group.title}</span>
                <span className="capability-tab-count mono">
                  {group.items.length} tools
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeIndex}`}
        tabIndex={0}
        className="capability-stage"
      >
        <div className="capability-stage-inner" key={active.title}>
          <div className="capability-stage-head">
            <h3>{active.title}</h3>
            <p>{active.application}</p>
          </div>

          <ul className="capability-items">
            {active.items.map((item) => (
              <li className="capability-item" key={item.name}>
                <span className="capability-tech">{item.name}</span>
                {item.projects && item.projects.length > 0 ? (
                  <div className="capability-links">
                    {item.projects.map((proj) => (
                      <Link
                        key={`${item.name}-${proj.slug}`}
                        className="capability-project-link link-arrow-ne"
                        href={`/projects/${proj.slug}`}
                        transitionTypes={["nav-forward"]}
                      >
                        {proj.label} <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <span className="capability-meta">Applied across portfolio</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
