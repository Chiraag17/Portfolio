// ============================================================================
// ProjectInspectionShell — Shared Spatial Breadcrumb & Inspection Frame
// ============================================================================

'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { Project } from '@/types/project';
import { BLOGFLOW_STAGES, BlogFlowInspection } from './BlogFlowInspection';
import { RentflixInspection } from './RentflixInspection';
import { AuvSecurityInspection } from './AuvSecurityInspection';

interface ProjectInspectionShellProps {
  project: Project;
  onClose: () => void;
  reducedMotion: boolean;
}

/**
 * Architectural inspection container guaranteeing clear orientation:
 *   - Where am I?  03 / BUILD
 *   - What am I looking at?  <PROJECT TITLE> (+ stage index for BlogFlow)
 *   - How do I go back?  ← BACK TO BUILD (and Escape key)
 */
export function ProjectInspectionShell({
  project,
  onClose,
  reducedMotion,
}: ProjectInspectionShellProps) {
  const [blogFlowStage, setBlogFlowStage] = useState(0);
  const regionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    regionRef.current?.focus({ preventScroll: true });
  }, [project.id]);

  const isSecurity = project.id === 'auv-cyberattack-detection';
  const activeStageMeta =
    project.id === 'blogflow-ai' ? BLOGFLOW_STAGES[blogFlowStage] : null;

  return (
    <motion.div
      ref={regionRef}
      tabIndex={-1}
      key={`inspection-${project.id}`}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      role="region"
      aria-label={`${project.title} Engineering Inspection`}
      className={`fixed inset-x-3 top-[4.75rem] bottom-14 md:inset-x-auto md:left-40 lg:left-44 md:right-12 md:top-20 md:bottom-7 z-30 flex flex-col border bg-[#07080d]/92 backdrop-blur-sm pointer-events-auto outline-none ${
        isSecurity ? 'border-[#8ea4c2]/30' : 'border-[#ece7e1]/16'
      }`}
    >
      {/* ─── Persistent Orientation Header ─── */}
      <header
        className={`shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b ${
          isSecurity ? 'border-[#8ea4c2]/20' : 'border-[#ece7e1]/12'
        }`}
      >
        {/* Breadcrumb Orientation */}
        <div
          aria-label="Current inspection path"
          className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase"
        >
          <span className="text-[#ece7e1]/50">03 / Build</span>
          <span aria-hidden="true" className="text-[#ece7e1]/28">
            /
          </span>
          <span className={isSecurity ? 'text-[#9db4d2]' : 'text-[#d8c4a6]'}>
            {project.shortTitle}
          </span>
          {activeStageMeta && (
            <>
              <span aria-hidden="true" className="text-[#ece7e1]/28">
                /
              </span>
              <span className="text-[#ece7e1]/80">
                {activeStageMeta.index} · {activeStageMeta.label}
              </span>
            </>
          )}
        </div>

        {/* Restrained Return Action */}
        <button
          type="button"
          onClick={onClose}
          className="min-h-[40px] px-3 py-1.5 font-mono text-[10px] tracking-[0.24em] uppercase text-[#ece7e1]/75 hover:text-[#d8c4a6] border border-transparent hover:border-[#ece7e1]/18 transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8c4a6]"
        >
          ← Back to Build
        </button>
      </header>

      {/* ─── Specialized Engineering Inspection Content ─── */}
      {project.id === 'blogflow-ai' && (
        <BlogFlowInspection
          project={project}
          stageIndex={blogFlowStage}
          onStageChange={setBlogFlowStage}
          reducedMotion={reducedMotion}
        />
      )}

      {project.id === 'rentflix' && <RentflixInspection project={project} />}

      {project.id === 'auv-cyberattack-detection' && (
        <AuvSecurityInspection project={project} />
      )}
    </motion.div>
  );
}
