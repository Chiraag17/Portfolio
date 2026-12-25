import type { ProjectCaseStudy } from "@/lib/content";

export function FieldnotesCaseStory({ project }: { project: ProjectCaseStudy }) {
  if (project.slug === "blogflow-ai") {
    const approval = project.diagram.nodes.find((node) => node.id === "humanApproval");
    return (
      <section className="fn-case-story fn-story-blog fn-section" aria-labelledby="fn-story-blog-title">
        <div className="fn-story-intro">
          <span className="fn-kicker">SYSTEM DETAIL / 01</span>
          <h2 id="fn-story-blog-title">The pause is<br /><em>part of the pipeline.</em></h2>
          <p>Research and drafting can advance automatically. Publishing waits for an explicit human decision.</p>
        </div>
        <div className="fn-story-blog-path" aria-label="Documented BlogFlow workflow from research through approval to publishing">
          <div><span>01 / SOURCE</span><strong>Research</strong><small>Tavily search and structured synthesis</small></div>
          <div><span>02 / COMPOSE</span><strong>Draft &amp; audit</strong><small>Gemini generation and quality checks</small></div>
          <div className="fn-story-blog-gate"><span>03 / CHECKPOINT</span><strong>Human approval</strong><small>{approval?.outputs ?? "An explicit editorial decision"}</small></div>
          <div><span>04 / DISPATCH</span><strong>Publish</strong><small>Gated WordPress REST API handoff</small></div>
        </div>
        <p className="fn-story-footnote">The public capture shows BlogFlow’s landing page. The authenticated editor is not represented here.</p>
      </section>
    );
  }

  if (project.slug === "rentflix") {
    const nodes = project.diagram.nodes;
    return (
      <section className="fn-case-story fn-story-rent fn-section" aria-labelledby="fn-story-rent-title">
        <div className="fn-story-rent-head">
          <span className="fn-kicker">INTEGRATION STUDY / 02</span>
          <h2 id="fn-story-rent-title">A place to search.<br /><em>A system of boundaries.</em></h2>
          <p>The public repository documents the application’s dependencies and integration points. This spatial study maps those verified boundaries without depicting an unverified interface.</p>
        </div>
        <div className="fn-story-rent-system">
          <div className="fn-story-rent-plan" aria-hidden="true"><span>MAP LAYER / CONCEPTUAL</span><i /><i /><i /></div>
          <ol>
            {nodes.map((node) => <li key={node.id}><span>{node.step}</span><strong>{node.shortLabel}</strong><small>{node.layer}</small></li>)}
          </ol>
        </div>
        <p className="fn-story-footnote">Implementation screens and database schema are not available in the public repository.</p>
      </section>
    );
  }

  const [protection, monitoring, autoencoder, isolationForest] = project.diagram.nodes;
  return (
    <section className="fn-case-story fn-story-auv fn-section" aria-labelledby="fn-story-auv-title">
      <div className="fn-story-auv-head">
        <span className="fn-kicker">RESEARCH MODEL / 03</span>
        <h2 id="fn-story-auv-title">Protect the link.<br /><em>Question the pattern.</em></h2>
        <p>Three documented ideas form the conceptual defense: protected exchange, behavioral observation, and complementary unsupervised detectors.</p>
      </div>
      <div className="fn-story-auv-layers">
        <div><span>01 / LINK</span><strong>{protection.shortLabel}</strong><p>{protection.summary}</p></div>
        <div><span>02 / TRAFFIC</span><strong>{monitoring.shortLabel}</strong><p>{monitoring.summary}</p></div>
        <div><span>03 / MODELS</span><strong>{autoencoder.shortLabel}<br />+ {isolationForest.shortLabel}</strong><p>Reconstruction error and tree-based isolation offer two views of unusual records.</p></div>
      </div>
      <p className="fn-story-footnote">Conceptual model only. Dataset identifiers, cipher choices, and measured results are awaiting source artifacts.</p>
    </section>
  );
}
