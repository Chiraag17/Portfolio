type ProjectArtworkProps = {
  slug: string;
};

export function ProjectArtwork({ slug }: ProjectArtworkProps) {
  if (slug === "blogflow-ai") {
    return (
      <svg className="project-artwork artwork-blogflow" viewBox="0 0 640 460" fill="none" aria-hidden="true">
        <path className="art-connection" d="M116 252C178 252 173 133 247 133S308 324 386 324s71-127 138-127" />
        <path className="art-connection art-connection-secondary" d="M132 322c63 0 77-80 138-80s74 102 143 102 60-72 112-72" />
        <g className="flow-panel flow-panel-back" transform="rotate(-8 263 158)">
          <rect x="176" y="74" width="190" height="156" rx="2" />
          <path d="M198 111h126M198 132h96M198 171h70M198 190h116" />
        </g>
        <g className="flow-panel flow-panel-front" transform="rotate(5 379 255)">
          <rect x="291" y="174" width="201" height="162" rx="2" />
          <path d="M314 210h133M314 231h106M314 270h76M314 291h129" />
        </g>
        <circle className="flow-node" cx="116" cy="252" r="7" />
        <circle className="flow-node" cx="247" cy="133" r="7" />
        <circle className="flow-node" cx="386" cy="324" r="7" />
        <circle className="flow-node" cx="524" cy="197" r="7" />
      </svg>
    );
  }

  if (slug === "rentflix") {
    return (
      <svg className="project-artwork artwork-rentflix" viewBox="0 0 640 460" fill="none" aria-hidden="true">
        <path className="city-ground" d="M84 355h472M128 381h384" />
        <path className="city-perspective" d="m115 355 205 76 205-76M162 355l158 57 158-57M320 431V119" />
        <path className="building building-short" d="M130 238h96v117h-96z" />
        <path className="building building-tall" d="M246 142h112v213H246z" />
        <path className="building building-mid" d="M380 196h108v159H380z" />
        <path className="building-detail" d="M153 265h18v22h-18zM185 265h18v22h-18zM153 305h18v22h-18zM185 305h18v22h-18zM270 170h22v27h-22zM312 170h22v27h-22zM270 216h22v27h-22zM312 216h22v27h-22zM270 262h22v27h-22zM312 262h22v27h-22zM404 224h20v25h-20zM444 224h20v25h-20zM404 267h20v25h-20zM444 267h20v25h-20z" />
        <circle className="city-marker" cx="320" cy="111" r="9" />
        <path className="city-marker-line" d="M320 120v22" />
      </svg>
    );
  }

  return (
    <svg className="project-artwork artwork-auv" viewBox="0 0 640 460" fill="none" aria-hidden="true">
      <path className="sonar-wave sonar-wave-outer" d="M108 354a212 212 0 0 1 424 0M154 354a166 166 0 0 1 332 0M202 354a118 118 0 0 1 236 0" />
      <path className="network-link" d="m320 354 43-135 93-67M320 354l-118-80-37-104M320 354l144-42 67 49M320 354l-17 59-102 28" />
      <path className="network-link network-link-muted" d="m202 274 161-55M363 219l93 67M202 274l-1 138M363 219l101 93M303 413l-102-1" />
      <circle className="network-node" cx="320" cy="354" r="11" />
      <circle className="network-node network-node-accent" cx="363" cy="219" r="8" />
      <circle className="network-node" cx="456" cy="152" r="7" />
      <circle className="network-node" cx="202" cy="274" r="8" />
      <circle className="network-node" cx="165" cy="170" r="6" />
      <circle className="network-node" cx="464" cy="312" r="7" />
      <circle className="network-node" cx="531" cy="361" r="6" />
      <circle className="network-node" cx="303" cy="413" r="7" />
      <circle className="signal-ping" cx="320" cy="354" r="25" />
    </svg>
  );
}
