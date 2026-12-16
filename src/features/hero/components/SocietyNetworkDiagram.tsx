import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import * as Tooltip from '@radix-ui/react-tooltip';
import { MonetunesMark, SocietyNodeLogo } from '@/components/icons';
import { NETWORK_NODES } from '@/data/societies';
import { cn } from '@/lib/cn';
import { EASE_OUT_EXPO } from '@/lib/motion';
import type { SocietyNodeId } from '@/types/marketing';

interface SocietyNetworkDiagramProps {
  isScanning: boolean;
}

const STAGE_W = 560;
const STAGE_H = 380;
const HUB_CENTER_X = STAGE_W / 2;
const HUB_CENTER_Y = STAGE_H / 2;
const SOUND_WAVE_RINGS = [0, 1, 2];

function getSpokeEndpoints(nodeCx: number, nodeCy: number, side: 'left' | 'right') {
  const hubFrameHalf = 74;
  const nodeRadius = 48;

  const targetX = side === 'left' ? HUB_CENTER_X - hubFrameHalf : HUB_CENTER_X + hubFrameHalf;
  const targetY =
    nodeCy < HUB_CENTER_Y
      ? HUB_CENTER_Y - 38
      : nodeCy > HUB_CENTER_Y
        ? HUB_CENTER_Y + 38
        : HUB_CENTER_Y;

  const dx = targetX - nodeCx;
  const dy = targetY - nodeCy;
  const length = Math.hypot(dx, dy);

  return {
    startX: nodeCx + (dx / length) * nodeRadius,
    startY: nodeCy + (dy / length) * nodeRadius,
    endX: targetX,
    endY: targetY,
    length,
  };
}

export function SocietyNetworkDiagram({ isScanning }: SocietyNetworkDiagramProps) {
  const [activeNode, setActiveNode] = useState<SocietyNodeId | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="relative block h-auto w-full"
      aria-label="Global royalty reconciliation network connecting 200+ collection societies to Monetunes"
    >
      <div className="relative aspect-[560/380] w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[38%] w-[26%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-crimson/25 blur-[42px] transition-opacity duration-500"
          style={{ opacity: isScanning ? 0.95 : 0.48 }}
        />

        <svg
          viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {NETWORK_NODES.map((node) => {
              const { startX, startY, endX, endY } = getSpokeEndpoints(
                node.cx,
                node.cy,
                node.side
              );
              return (
                <linearGradient
                  key={`grad-${node.id}`}
                  id={`pulse-crimson-${node.id}`}
                  gradientUnits="userSpaceOnUse"
                  x1={startX}
                  y1={startY}
                  x2={endX}
                  y2={endY}
                >
                  <stop offset="0%" stopColor="#E11D38" stopOpacity="0" />
                  <stop offset="55%" stopColor="#FF2E4D" stopOpacity="1" />
                  <stop offset="100%" stopColor="#E11D38" stopOpacity="0.1" />
                </linearGradient>
              );
            })}
            <filter id="crimson-beam-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {NETWORK_NODES.map((node) => {
            const { startX, startY, endX, endY, length } = getSpokeEndpoints(
              node.cx,
              node.cy,
              node.side
            );
            const pathD = `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)}`;
            const isHighlighted = activeNode === node.id;
            const beamLen = 40;
            const gapLen = Math.ceil(length + 90);

            return (
              <g key={node.id}>
                <path
                  d={pathD}
                  stroke={isHighlighted ? 'rgba(225, 29, 56, 0.78)' : 'rgba(255, 255, 255, 0.14)'}
                  strokeWidth={isHighlighted ? 1.8 : 1.15}
                  fill="none"
                  className="transition-all duration-300"
                />

                {!prefersReducedMotion && (
                  <motion.path
                    d={pathD}
                    stroke={`url(#pulse-crimson-${node.id})`}
                    strokeWidth={isHighlighted || isScanning ? 2.6 : 1.9}
                    strokeLinecap="round"
                    strokeDasharray={`${beamLen} ${gapLen}`}
                    fill="none"
                    // filter="url(#crimson-beam-glow)"
                    initial={{ strokeDashoffset: beamLen }}
                    animate={{ strokeDashoffset: -(length + 50) }}
                    transition={{
                      duration: isScanning ? 0.7 : 1.5,
                      repeat: Infinity,
                      repeatDelay: isScanning ? 0.1 : 0.35,
                      ease: 'easeInOut',
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Outer plain div preserves exact CSS centering independently of Framer Motion scale */}
        <div className="absolute left-1/2 top-1/2 z-10 aspect-square w-[25%] -translate-x-1/2 -translate-y-1/2">
          {!prefersReducedMotion &&
            SOUND_WAVE_RINGS.map((ringIndex) => {
              const waveDuration = isScanning ? 1.8 : 3.6;
              return (
                <motion.div
                  key={ringIndex}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full border border-white/20 bg-[radial-gradient(circle,transparent_58%,rgba(216,26,55,0.14)_90%,rgba(255,255,255,0.08)_100%)] shadow-[inset_0_0_24px_rgba(216,26,55,0.22),0_0_18px_rgba(216,26,55,0.16)]"
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{
                    scale: [0.85, 2.25],
                    opacity: isScanning ? [0, 0.85, 0.45, 0] : [0, 0.65, 0.32, 0],
                  }}
                  transition={{
                    duration: waveDuration,
                    delay: ringIndex * (waveDuration / SOUND_WAVE_RINGS.length),
                    repeat: Infinity,
                    ease: 'easeOut',
                    times: [0, 0.18, 0.65, 1],
                  }}
                />
              );
            })}

          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="relative h-full w-full"
          >
            <motion.div
              animate={
                prefersReducedMotion || !isScanning
                  ? undefined
                  : {
                    scale: [1, 1.035, 1],
                    // boxShadow: [
                    //   '0 0 0 0 rgba(216,26,55,0.28)',
                    //   '0 0 36px 4px rgba(216,26,55,0.5)',
                    //   '0 0 0 0 rgba(216,26,55,0.28)',
                    // ],
                  }
              }
              transition={{
                duration: 0.95,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="flex h-full w-full items-center justify-center rounded-full bg-brand-crimson shadow-crimson-glow"
            >
              <MonetunesMark className="h-[52%] w-[52%] text-white" />
            </motion.div>
          </motion.div>
        </div>

        {NETWORK_NODES.map((node, index) => {
          const leftPct = `${(node.cx / STAGE_W) * 100}%`;
          const topPct = `${(node.cy / STAGE_H) * 100}%`;
          const isHighlighted = activeNode === node.id;

          return (
            <div
              key={node.id}
              className="absolute z-20 aspect-square w-[17.5%] -translate-x-1/2 -translate-y-1/2"
              style={{ left: leftPct, top: topPct }}
            >
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <motion.button
                    type="button"
                    onMouseEnter={() => setActiveNode(node.id)}
                    onMouseLeave={() => setActiveNode(null)}
                    onFocus={() => setActiveNode(node.id)}
                    onBlur={() => setActiveNode(null)}
                    aria-label={`${node.name} — ${node.territory} (${node.royaltyTypes})`}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.1 + index * 0.05,
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    className={cn(
                      'flex h-full w-full items-center justify-center rounded-full border bg-[#F9F9F9]/[0.04] p-[18%] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
                      isHighlighted || isScanning
                        ? 'border-brand-crimson/75 shadow-node-glow'
                        : 'border-[rgba(249,249,249,0.18)] hover:border-brand-crimson/70'
                    )}
                  >
                    <SocietyNodeLogo id={node.id} />
                  </motion.button>
                </Tooltip.Trigger>

                <Tooltip.Portal>
                  <Tooltip.Content
                    side={node.side === 'left' ? 'left' : 'right'}
                    sideOffset={10}
                    collisionPadding={8}
                    className="z-50 max-w-[210px] rounded-lg border border-white/15 bg-[#141418]/95 px-3 py-2 text-left shadow-xl shadow-black/80 backdrop-blur-md"
                  >
                    <div className="text-xs font-semibold text-white">{node.name}</div>
                    <div className="mt-0.5 text-[11px] font-medium text-brand-crimson">
                      {node.territory}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-400">{node.royaltyTypes}</div>
                    <Tooltip.Arrow className="fill-[#141418]" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </div>
          );
        })}
      </div>
    </div>
  );
}
