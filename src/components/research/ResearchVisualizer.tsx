import { useMemo, useState } from 'react';
import type { ResearchItem } from '@/types';

interface VisualizerProps {
  model: NonNullable<ResearchItem['interactiveModel']>;
}

export function ResearchVisualizer({ model }: VisualizerProps) {
  const [lr, setLr] = useState(0.14);
  const [momentum, setMomentum] = useState(0.75);
  const [theta, setTheta] = useState(0.25);
  const [sigma, setSigma] = useState(0.45);
  const [degree, setDegree] = useState(4);
  const [ridge, setRidge] = useState(0.1);

  const gradientPoints = useMemo(() => {
    let x = -1.8;
    let y = 0.9;
    let vx = 0;
    let vy = 0;
    const path: { x: number; y: number }[] = [{ x, y }];
    for (let i = 0; i < 28; i++) {
      const gx = x;
      const gy = 10 * y;
      vx = momentum * vx - lr * gx;
      vy = momentum * vy - lr * gy;
      x = Math.max(-2.2, Math.min(2.2, x + vx));
      y = Math.max(-1.4, Math.min(1.4, y + vy));
      path.push({ x, y });
    }
    return path;
  }, [lr, momentum]);

  const ouSeries = useMemo(() => {
    const points: number[] = [0];
    let val = 0;
    for (let t = 1; t <= 48; t++) {
      const pseudoNoise = Math.sin(t * 1.73) * 0.65 + Math.cos(t * 3.11) * 0.35;
      val = val - theta * val * 0.25 + sigma * pseudoNoise * 0.35;
      points.push(val);
    }
    return points;
  }, [theta, sigma]);

  const bvCurve = useMemo(() => {
    const train: number[] = [];
    const val: number[] = [];
    for (let d = 1; d <= 12; d++) {
      const tr = Math.max(0.04, 0.85 * Math.exp(-0.32 * d) + ridge * 0.15);
      const variancePenalty = Math.max(0, (d - 4) * (d - 4) * (0.045 / (1 + ridge * 4)));
      const va = tr + 0.12 + variancePenalty;
      train.push(tr);
      val.push(va);
    }
    return { train, val };
  }, [ridge]);

  if (model === 'gradient-descent') {
    const toSvgX = (x: number) => ((x + 2.2) / 4.4) * 320;
    const toSvgY = (y: number) => ((1.4 - y) / 2.8) * 180;
    const polyline = gradientPoints.map((p) => `${toSvgX(p.x).toFixed(1)},${toSvgY(p.y).toFixed(1)}`).join(' ');
    const finalDist = Math.hypot(
      gradientPoints[gradientPoints.length - 1].x,
      gradientPoints[gradientPoints.length - 1].y
    );

    return (
      <div className="surface-card rounded-2xl p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-electric">
              Interactive Simulation
            </p>
            <h4 className="text-sm font-semibold text-primary-ink">
              2D Momentum Trajectory on Anisotropic Quadratic Bowl
            </h4>
          </div>
          <span className="font-mono text-xs text-muted-ink">
            Final ‖w‖ = {finalDist.toFixed(3)}
          </span>
        </div>

        <svg viewBox="0 0 320 180" className="w-full rounded-xl border border-subtle bg-obsidian/90">
          {[0.35, 0.7, 1.1].map((r, i) => (
            <ellipse
              key={i}
              cx={160}
              cy={90}
              rx={r * 70}
              ry={r * 24}
              fill="none"
              stroke="rgba(146,153,166,0.22)"
              strokeDasharray="3 3"
            />
          ))}
          <circle cx={160} cy={90} r={3.5} fill="#10B981" />
          <polyline fill="none" stroke="#3B82F6" strokeWidth="2" points={polyline} />
          {gradientPoints.map((p, idx) => (
            <circle
              key={idx}
              cx={toSvgX(p.x)}
              cy={toSvgY(p.y)}
              r={idx === 0 ? 3.5 : 2}
              fill={idx === 0 ? '#8B5CF6' : '#60A5FA'}
            />
          ))}
        </svg>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-xs text-muted-ink">
            <span className="flex justify-between font-mono">
              <span>Learning Rate (α)</span>
              <span className="text-primary-ink">{lr.toFixed(2)}</span>
            </span>
            <input
              type="range"
              min="0.02"
              max="0.24"
              step="0.01"
              value={lr}
              onChange={(e) => setLr(Number(e.target.value))}
              className="mt-1.5 w-full accent-blue-500"
            />
          </label>
          <label className="text-xs text-muted-ink">
            <span className="flex justify-between font-mono">
              <span>Momentum (β)</span>
              <span className="text-primary-ink">{momentum.toFixed(2)}</span>
            </span>
            <input
              type="range"
              min="0"
              max="0.95"
              step="0.05"
              value={momentum}
              onChange={(e) => setMomentum(Number(e.target.value))}
              className="mt-1.5 w-full accent-violet-500"
            />
          </label>
        </div>
      </div>
    );
  }

  if (model === 'brownian-alpha') {
    const maxAbs = Math.max(1, ...ouSeries.map((v) => Math.abs(v)));
    const pts = ouSeries
      .map((v, i) => `${(i / 48) * 320},${90 - (v / maxAbs) * 68}`)
      .join(' ');

    return (
      <div className="surface-card rounded-2xl p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-electric">
              Synthetic Stochastic Model
            </p>
            <h4 className="text-sm font-semibold text-primary-ink">
              Ornstein-Uhlenbeck Mean Reversion vs Diffusion Noise
            </h4>
          </div>
          <span className="font-mono text-xs text-muted-ink">
            θ/σ = {(theta / Math.max(0.05, sigma)).toFixed(2)}
          </span>
        </div>

        <svg viewBox="0 0 320 180" className="w-full rounded-xl border border-subtle bg-obsidian/90">
          <line x1="0" y1="90" x2="320" y2="90" stroke="rgba(146,153,166,0.28)" strokeDasharray="4 4" />
          <polyline fill="none" stroke="#8B5CF6" strokeWidth="2" points={pts} />
        </svg>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-xs text-muted-ink">
            <span className="flex justify-between font-mono">
              <span>Mean Reversion (θ)</span>
              <span className="text-primary-ink">{theta.toFixed(2)}</span>
            </span>
            <input
              type="range"
              min="0"
              max="0.9"
              step="0.05"
              value={theta}
              onChange={(e) => setTheta(Number(e.target.value))}
              className="mt-1.5 w-full accent-blue-500"
            />
          </label>
          <label className="text-xs text-muted-ink">
            <span className="flex justify-between font-mono">
              <span>Diffusion Volatility (σ)</span>
              <span className="text-primary-ink">{sigma.toFixed(2)}</span>
            </span>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={sigma}
              onChange={(e) => setSigma(Number(e.target.value))}
              className="mt-1.5 w-full accent-violet-500"
            />
          </label>
        </div>
      </div>
    );
  }

  const mapErrY = (e: number) => Math.max(12, Math.min(168, 165 - e * 110));
  const trainPts = bvCurve.train.map((e, i) => `${(i / 11) * 300 + 10},${mapErrY(e)}`).join(' ');
  const valPts = bvCurve.val.map((e, i) => `${(i / 11) * 300 + 10},${mapErrY(e)}`).join(' ');
  const selectedX = ((degree - 1) / 11) * 300 + 10;

  return (
    <div className="surface-card rounded-2xl p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-electric">
            Generalization Curve
          </p>
          <h4 className="text-sm font-semibold text-primary-ink">
            Training vs Validation Error Under L2 Regularization
          </h4>
        </div>
        <span className="font-mono text-xs text-muted-ink">
          Val MSE @ deg {degree}: {bvCurve.val[degree - 1].toFixed(3)}
        </span>
      </div>

      <svg viewBox="0 0 320 180" className="w-full rounded-xl border border-subtle bg-obsidian/90">
        <line x1={selectedX} y1="10" x2={selectedX} y2="170" stroke="rgba(59,130,246,0.35)" strokeDasharray="3 3" />
        <polyline fill="none" stroke="#3B82F6" strokeWidth="2" points={trainPts} />
        <polyline fill="none" stroke="#8B5CF6" strokeWidth="2" points={valPts} />
      </svg>

      <div className="mt-3 flex gap-4 font-mono text-[11px] text-muted-ink">
        <span className="text-electric">● Training Error</span>
        <span className="text-violetAccent">● Validation Error</span>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-xs text-muted-ink">
          <span className="flex justify-between font-mono">
            <span>Polynomial Degree</span>
            <span className="text-primary-ink">{degree}</span>
          </span>
          <input
            type="range"
            min="1"
            max="12"
            step="1"
            value={degree}
            onChange={(e) => setDegree(Number(e.target.value))}
            className="mt-1.5 w-full accent-blue-500"
          />
        </label>
        <label className="text-xs text-muted-ink">
          <span className="flex justify-between font-mono">
            <span>L2 Penalty (λ)</span>
            <span className="text-primary-ink">{ridge.toFixed(2)}</span>
          </span>
          <input
            type="range"
            min="0"
            max="1.0"
            step="0.05"
            value={ridge}
            onChange={(e) => setRidge(Number(e.target.value))}
            className="mt-1.5 w-full accent-violet-500"
          />
        </label>
      </div>
    </div>
  );
}
