import { useState } from 'react';
import { CONSTELLATION_EDGES, CONSTELLATION_NODES, type ConstellationNode } from '@/data/skills';

const GROUP_COLOR: Record<ConstellationNode['group'], string> = {
  core: '#3B82F6',
  programming: '#60A5FA',
  ai: '#8B5CF6',
  tools: '#10B981',
  communication: '#F59E0B',
};

export function TechConstellation() {
  const [activeId, setActiveId] = useState<string>('center');
  const activeNode =
    CONSTELLATION_NODES.find((n) => n.id === activeId) ?? CONSTELLATION_NODES[0];

  const isConnected = (nodeId: string) =>
    nodeId === activeId ||
    CONSTELLATION_EDGES.some(
      ([a, b]) => (a === activeId && b === nodeId) || (b === activeId && a === nodeId)
    );

  return (
    <div className="surface-card rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-primary-ink">
            Technology Constellation
          </h3>
          <p className="text-xs text-muted-ink">
            Select or hover any node to trace how languages, tooling, and AI domains connect.
          </p>
        </div>
        <span className="rounded-full border border-subtle px-2.5 py-1 font-mono text-[11px] text-electric">
          {activeNode.label}
        </span>
      </div>

      <div className="relative h-72 w-full overflow-hidden rounded-xl border border-subtle bg-grid-pattern sm:h-80">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
          {CONSTELLATION_EDGES.map(([fromId, toId]) => {
            const from = CONSTELLATION_NODES.find((n) => n.id === fromId);
            const to = CONSTELLATION_NODES.find((n) => n.id === toId);
            if (!from || !to) return null;
            const highlighted = fromId === activeId || toId === activeId;
            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={highlighted ? '#3B82F6' : 'currentColor'}
                strokeOpacity={highlighted ? 0.85 : 0.16}
                strokeWidth={highlighted ? 0.55 : 0.3}
              />
            );
          })}
        </svg>

        {CONSTELLATION_NODES.map((node) => {
          const active = node.id === activeId;
          const linked = isConnected(node.id);
          return (
            <button
              key={node.id}
              type="button"
              onMouseEnter={() => setActiveId(node.id)}
              onClick={() => setActiveId(node.id)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 font-mono text-[11px] transition-all duration-200 ${
                active
                  ? 'z-20 scale-110 border-electric bg-electric text-white shadow-lg shadow-electric/30'
                  : linked
                  ? 'z-10 border-strong bg-[var(--bg-secondary)] text-primary-ink'
                  : 'border-subtle bg-[var(--bg-secondary)]/80 text-muted-ink opacity-65 hover:opacity-100'
              }`}
            >
              <span
                className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: GROUP_COLOR[node.group] }}
              />
              {node.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col justify-between gap-2 rounded-xl border border-subtle bg-black/10 px-4 py-3 sm:flex-row sm:items-center">
        <span className="font-mono text-xs text-primary-ink">{activeNode.label}</span>
        <span className="text-xs text-muted-ink">{activeNode.description}</span>
      </div>
    </div>
  );
}
