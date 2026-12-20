type ProjectArtworkProps = {
  slug: string;
};

export function ProjectArtwork({ slug }: ProjectArtworkProps) {
  if (slug === "blogflow-ai") {
    return (
      <svg
        className="project-artwork artwork-blogflow"
        viewBox="0 0 720 460"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bf-sheet-cobalt" x1="160" y1="90" x2="540" y2="370" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2348F5" />
            <stop offset="100%" stopColor="#142C9E" />
          </linearGradient>
          <linearGradient id="bf-sheet-light" x1="250" y1="150" x2="590" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5F3EC" />
            <stop offset="100%" stopColor="#DCE2FF" />
          </linearGradient>
        </defs>

        {/* Background parametric grid */}
        <path
          className="bf-grid"
          d="M70 112h580M70 176h580M70 240h580M70 304h580M70 368h580M150 64v344M270 64v344M390 64v344M510 64v344"
          stroke="#2348F5"
          strokeOpacity="0.1"
          strokeWidth="1"
        />

        {/* Folded ribbon trajectory connecting workflow planes */}
        <path
          className="art-connection"
          d="M84 282C168 282 174 128 266 128S348 336 456 336s104-160 184-160"
          stroke="#2348F5"
          strokeWidth="2.2"
          strokeDasharray="6 7"
          strokeLinecap="round"
        />
        <path
          className="art-connection-secondary"
          d="M110 348c78 0 92-122 178-122s84 134 176 134 84-96 154-96"
          stroke="#171B25"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />

        {/* Layered folded workflow sheets */}
        <g className="flow-panel flow-panel-back">
          <path d="M168 118l212-30 34 190-212 30z" fill="url(#bf-sheet-cobalt)" />
          <path d="M198 158l146-21M204 186l108-15M212 224l82-12M217 250l134-19" stroke="#DCE2FF" strokeOpacity="0.72" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        <g className="flow-panel flow-panel-mid">
          <path d="M276 164l220-16 14 192-220 16z" fill="#C5C9D5" fillOpacity="0.58" stroke="#171B25" strokeOpacity="0.22" strokeWidth="1" />
        </g>

        <g className="flow-panel flow-panel-front">
          <path d="M324 184l228 22-20 184-228-22z" fill="url(#bf-sheet-light)" stroke="#2348F5" strokeOpacity="0.32" strokeWidth="1.3" />
          <path d="M352 226l148 14M349 254l112 11M344 294l84 8M341 322l142 14" stroke="#171B25" strokeOpacity="0.4" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="516" cy="242" r="5" fill="#2348F5" />
        </g>

        {/* Workflow junction nodes */}
        <circle className="flow-node" cx="84" cy="282" r="7.5" fill="#171B25" stroke="#DCE2FF" strokeWidth="4" />
        <circle className="flow-node" cx="266" cy="128" r="8.5" fill="#F5F3EC" stroke="#2348F5" strokeWidth="3.5" />
        <circle className="flow-node" cx="456" cy="336" r="8.5" fill="#2348F5" stroke="#F5F3EC" strokeWidth="3.5" />
        <circle className="flow-node" cx="640" cy="176" r="7.5" fill="#171B25" stroke="#DCE2FF" strokeWidth="4" />
      </svg>
    );
  }

  if (slug === "rentflix") {
    return (
      <svg
        className="project-artwork artwork-rentflix"
        viewBox="0 0 640 460"
        fill="none"
        aria-hidden="true"
      >
        {/* Axonometric coordinate plane */}
        <path
          className="rf-plane"
          d="M84 328L320 220l236 108-236 108L84 328z"
          fill="#DCE2FF"
          fillOpacity="0.42"
          stroke="#171B25"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <path
          className="city-grid"
          d="M143 301l236 108M202 274l236 108M261 247l236 108M143 355l236-108M202 382l236-108M261 409l236-108"
          stroke="#171B25"
          strokeOpacity="0.11"
          strokeWidth="1"
        />

        {/* Folded architectural volumes */}
        <g className="rf-volume rf-volume-left">
          <path d="M168 296v-96l72-33v96z" fill="#C5C9D5" stroke="#171B25" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M240 167l56 26v96l-56-26z" fill="#F5F3EC" stroke="#171B25" strokeOpacity="0.2" strokeWidth="1" />
          <path d="M168 200l72-33 56 26-72 33z" fill="#DCE2FF" stroke="#171B25" strokeOpacity="0.2" strokeWidth="1" />
        </g>

        <g className="rf-volume rf-volume-center">
          <path d="M268 332V156l68-31v176z" fill="#171B25" />
          <path d="M336 125l66 30v176l-66-30z" fill="#2348F5" />
          <path d="M268 156l68-31 66 30-68 31z" fill="#DCE2FF" />
          <path
            className="rf-windows"
            d="M352 162l34 15M352 192l34 15M352 222l34 15M352 252l34 15"
            stroke="#F5F3EC"
            strokeOpacity="0.72"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>

        <g className="rf-volume rf-volume-right">
          <path d="M402 318v-84l58-26v84z" fill="#F5F3EC" stroke="#171B25" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M460 208l44 20v84l-44-20z" fill="#C5C9D5" stroke="#171B25" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M402 234l58-26 44 20-58 26z" fill="#E8ECF9" stroke="#171B25" strokeOpacity="0.18" strokeWidth="1" />
        </g>

        {/* Spatial discovery pin */}
        <g className="city-marker-group">
          <path className="city-marker-line" d="M334 86v42" stroke="#2348F5" strokeWidth="1.5" strokeDasharray="3 4" />
          <circle className="city-marker" cx="334" cy="78" r="10" fill="#2348F5" />
          <circle cx="334" cy="78" r="3.5" fill="#F5F3EC" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="project-artwork artwork-auv"
      viewBox="0 0 600 460"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="auv-core-glow" cx="50%" cy="68%" r="45%">
          <stop offset="0%" stopColor="#2348F5" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#171B25" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="600" height="460" fill="url(#auv-core-glow)" />

      {/* Parametric acoustic wave ribbons */}
      <path className="auv-wave" d="M-10 318C120 264 218 358 300 318s190-54 310 0" stroke="#C5C9D5" strokeOpacity="0.22" strokeWidth="1.1" />
      <path className="auv-wave" d="M-10 342C120 288 218 382 300 342s190-54 310 0" stroke="#3B61FF" strokeOpacity="0.45" strokeWidth="1.3" />
      <path className="auv-wave" d="M-10 366C120 312 218 406 300 366s190-54 310 0" stroke="#DCE2FF" strokeOpacity="0.22" strokeWidth="1.1" />

      {/* Concentric sonar arcs */}
      <path className="sonar-wave sonar-wave-outer" d="M92 318a208 208 0 0 1 416 0" stroke="#3B61FF" strokeOpacity="0.34" strokeWidth="1.3" strokeDasharray="3 7" />
      <path className="sonar-wave" d="M148 318a152 152 0 0 1 304 0" stroke="#C5C9D5" strokeOpacity="0.38" strokeWidth="1.3" />
      <path className="sonar-wave" d="M204 318a96 96 0 0 1 192 0" stroke="#DCE2FF" strokeOpacity="0.58" strokeWidth="1.4" />

      {/* Connected network telemetry graph */}
      <path
        className="network-link"
        d="M300 318l56-126 98-52M300 318l-112-84-42-92M300 318l146-32 76 58M300 318l-34 78-92-12"
        stroke="#C5C9D5"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path
        className="network-link network-link-muted"
        d="M188 234l168-42M356 192l90 94M188 234l-14 150"
        stroke="#3B61FF"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="3 5"
      />

      <circle className="signal-ping" cx="300" cy="318" r="24" stroke="#DCE2FF" strokeOpacity="0.65" strokeWidth="1.3" />
      <circle className="network-node network-node-accent" cx="300" cy="318" r="9.5" fill="#2348F5" stroke="#F5F3EC" strokeWidth="2.5" />
      <circle className="network-node" cx="356" cy="192" r="7" fill="#DCE2FF" stroke="#171B25" strokeWidth="2.5" />
      <circle className="network-node" cx="454" cy="140" r="6" fill="#C5C9D5" stroke="#171B25" strokeWidth="2" />
      <circle className="network-node" cx="188" cy="234" r="7.5" fill="#C5C9D5" stroke="#171B25" strokeWidth="2.5" />
      <circle className="network-node" cx="146" cy="142" r="5.5" fill="#3B61FF" stroke="#DCE2FF" strokeWidth="2" />
      <circle className="network-node" cx="446" cy="286" r="6.5" fill="#C5C9D5" stroke="#171B25" strokeWidth="2" />
      <circle className="network-node" cx="266" cy="396" r="6" fill="#DCE2FF" stroke="#171B25" strokeWidth="2" />
    </svg>
  );
}
