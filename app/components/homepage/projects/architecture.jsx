const gold = "#d6b48a";

function Box({ x, y, w, h, title, sub, strong }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#0c0f0d" stroke={strong ? gold : "rgba(255,255,255,0.22)"} strokeWidth="1.2" />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" fill="#f4efe6" fontSize="14" fontFamily="inherit">
        {title}
      </text>
      {sub ? (
        <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" fill="#b7b0a4" fontSize="11" fontFamily="inherit">
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function Flow({ d, delay = "0s" }) {
  return (
    <>
      <path d={d} stroke={gold} strokeOpacity="0.7" strokeWidth="1.4" fill="none" markerEnd="url(#arrow)" />
      <circle r="3.5" fill={gold} className="arch-dot" style={{ offsetPath: `path("${d}")`, animationDelay: delay }} />
    </>
  );
}

function Band({ y, text }) {
  return (
    <g>
      <rect x="170" y={y} width="770" height="38" fill="none" stroke={gold} strokeOpacity="0.45" strokeDasharray="5 5" />
      <text x="555" y={y + 24} textAnchor="middle" fill={gold} fontSize="12" letterSpacing="0.8" fontFamily="inherit">
        {text}
      </text>
    </g>
  );
}

export default function Architecture() {
  return (
    <figure className="mt-10 border border-white/10 bg-[#0c0f0d] p-4 md:p-6">
      <figcaption className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[#d6b48a]">
        Zagoal platform · how a booking moves
      </figcaption>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 960 470"
          className="min-w-[760px] w-full"
          role="img"
          aria-label="Architecture: clients call NestJS services. A booking and its outbox event commit in one transaction. The outbox publishes to Kafka, and consumer services process events idempotently. Services use PostgreSQL, Redis, and Neo4j. Resilience controls surround the services, and tracing and metrics observe them."
        >
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0L10 5L0 10z" fill={gold} />
            </marker>
          </defs>

          <Band y="14" text="CIRCUIT BREAKERS · EXPONENTIAL BACKOFF · BACKPRESSURE · PRIORITY QUEUES · CAPACITY LIMITS" />

          <Box x="16" y="170" w="120" h="70" title="Clients" sub="REST requests" />
          <Flow d="M136 205 H190" />

          <rect x="190" y="84" width="250" height="236" fill="#0c0f0d" stroke={gold} strokeWidth="1.2" />
          <text x="315" y="108" textAnchor="middle" fill="#f4efe6" fontSize="15" fontFamily="inherit">NestJS services</text>
          <text x="315" y="126" textAnchor="middle" fill="#b7b0a4" fontSize="11" fontFamily="inherit">16 services · ~1,260 endpoints</text>
          <Box x="208" y="142" w="214" h="54" title="Booking + outbox event" sub="one DB transaction" strong />
          <Box x="208" y="208" w="214" h="42" title="Idempotency keys" sub="retries never double-book" />
          <Box x="208" y="262" w="214" h="42" title="Bull queues" sub="priority · capacity limits" />

          <Flow d="M422 169 H520" delay="0.8s" />
          <Box x="520" y="140" w="130" h="86" title="Kafka" sub="async events" strong />
          <Flow d="M650 183 H730" delay="1.6s" />
          <Box x="730" y="120" w="200" h="126" title="Consumer services" sub="idempotent processing" />

          <path d="M260 320 V352 M400 320 V352 M440 285 H525 V352" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" fill="none" />
          <Box x="190" y="352" w="140" h="44" title="PostgreSQL" sub="13 databases" />
          <Box x="345" y="352" w="110" h="44" title="Redis" />
          <Box x="470" y="352" w="110" h="44" title="Neo4j" />

          <Band y="416" text="CORRELATION + TRACE IDs · HEALTH CHECKS · REAL-TIME METRICS" />
        </svg>
      </div>
    </figure>
  );
}
