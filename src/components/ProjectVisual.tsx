import { useId, type ReactNode } from 'react'
import type { ProjectVisualVariant } from '@/data/projects'
import { cn } from '@/utils/cn'

/**
 * Representative, code-drawn UI illustrations for each case study.
 * They intentionally contain no real data, numbers, names or screenshots —
 * company projects are confidential.
 */

const C = {
  violet: '#8B5CF6',
  violetSoft: '#A78BFA',
  cyan: '#00D4FF',
  blue: '#60A5FA',
  green: '#34D399',
  amber: '#F59E0B',
  line: 'rgba(148,163,184,0.16)',
  faint: 'rgba(148,163,184,0.08)',
  skeleton: 'rgba(148,163,184,0.22)',
  skeletonSoft: 'rgba(148,163,184,0.12)',
  panel: 'rgba(255,255,255,0.025)',
}

function Bar({ x, y, w, h = 6, fill = C.skeleton, opacity = 1 }: { x: number; y: number; w: number; h?: number; fill?: string; opacity?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={Math.min(h / 2, 4)} fill={fill} opacity={opacity} />
}

function Panel({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx={10} fill={C.panel} stroke={C.line} />
      {children}
    </g>
  )
}

function AssetScene() {
  const pins: Array<[number, number, string]> = [
    [62, 124, C.cyan],
    [96, 146, C.cyan],
    [188, 128, C.violetSoft],
    [228, 118, C.violetSoft],
    [88, 218, C.cyan],
    [152, 226, C.cyan],
  ]
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <Panel key={i} x={i * 158} y={0} w={144} h={52}>
          <Bar x={12} y={14} w={46} h={5} />
          <Bar x={12} y={28} w={66 + i * 10} h={10} fill={i === 2 ? C.violet : C.cyan} opacity={0.75} />
        </Panel>
      ))}
      <Panel x={0} y={66} w={290} h={198}>
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`v${i}`} x1={34 + i * 32} y1={10} x2={34 + i * 32} y2={188} stroke={C.faint} />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line key={`h${i}`} x1={10} y1={30 + i * 34} x2={280} y2={30 + i * 34} stroke={C.faint} />
        ))}
      </Panel>
      <rect x={18} y={84} width={112} height={82} rx={8} fill="rgba(0,212,255,0.06)" stroke={C.cyan} strokeOpacity={0.5} strokeDasharray="4 4" />
      <rect x={150} y={96} width={118} height={70} rx={8} fill="rgba(139,92,246,0.07)" stroke={C.violet} strokeOpacity={0.55} strokeDasharray="4 4" />
      <rect x={40} y={186} width={150} height={64} rx={8} fill="rgba(0,212,255,0.05)" stroke={C.cyan} strokeOpacity={0.45} strokeDasharray="4 4" />
      {pins.map(([cx, cy, color]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={11} fill={color} opacity={0.14} />
          <circle cx={cx} cy={cy} r={4.5} fill={color} />
        </g>
      ))}
      <circle cx={256} cy={216} r={22} fill={C.amber} opacity={0.08} />
      <circle cx={256} cy={216} r={13} fill="none" stroke={C.amber} strokeOpacity={0.6} />
      <circle cx={256} cy={216} r={5} fill={C.amber} />
      <Panel x={304} y={66} w={156} h={198}>
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} transform={`translate(0 ${18 + i * 29})`}>
            <circle cx={18} cy={6} r={7} fill="none" stroke={i % 2 ? C.violetSoft : C.cyan} strokeOpacity={0.8} />
            <circle cx={18} cy={6} r={2.5} fill={i % 2 ? C.violetSoft : C.cyan} />
            <Bar x={34} y={0} w={68 - (i % 3) * 10} h={5} />
            <Bar x={34} y={10} w={44} h={4} fill={C.skeletonSoft} />
            <circle cx={140} cy={6} r={3.5} fill={i === 4 ? C.amber : C.green} />
          </g>
        ))}
      </Panel>
    </g>
  )
}

function ToolingScene() {
  const status = [C.green, C.green, C.amber, C.green]
  const production = [46, 62, 54, 70, 40, 58, 66, 50, 36, 48, 60, 44]
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={i * 72}
          y={0}
          width={62}
          height={20}
          rx={10}
          fill={i === 0 ? 'rgba(139,92,246,0.22)' : C.panel}
          stroke={i === 0 ? C.violet : C.line}
        />
      ))}
      {status.map((color, i) => (
        <Panel key={i} x={i * 117} y={32} w={105} h={124}>
          <circle cx={16} cy={16} r={4} fill={color} />
          <Bar x={26} y={13} w={40} h={5} />
          <rect x={16} y={30} width={73} height={40} rx={6} fill="rgba(96,165,250,0.12)" stroke={C.blue} strokeOpacity={0.5} />
          <rect x={26} y={40} width={22} height={20} rx={3} fill="rgba(96,165,250,0.25)" />
          <Bar x={54} y={42} w={26} h={4} fill={C.skeletonSoft} />
          <Bar x={54} y={52} w={18} h={4} fill={C.skeletonSoft} />
          {[0, 1, 2].map((j) => (
            <g key={j}>
              <line x1={52} y1={70} x2={22 + j * 30} y2={88} stroke={C.line} />
              <rect
                x={12 + j * 30}
                y={88}
                width={21}
                height={21}
                rx={5}
                fill={j === 1 ? 'rgba(0,212,255,0.18)' : 'rgba(139,92,246,0.18)'}
                stroke={j === 1 ? C.cyan : C.violetSoft}
                strokeOpacity={0.7}
              />
            </g>
          ))}
        </Panel>
      ))}
      <Panel x={0} y={170} w={460} h={94}>
        {production.map((height, i) => (
          <rect
            key={i}
            x={22 + i * 36 + Math.floor(i / 4) * 6}
            y={80 - height}
            width={18}
            height={height}
            rx={4}
            fill={i % 4 === 3 ? C.cyan : C.violet}
            opacity={i % 4 === 3 ? 0.8 : 0.55}
          />
        ))}
      </Panel>
    </g>
  )
}

function OeeScene({ gradientId }: { gradientId: string }) {
  const circumference = 2 * Math.PI * 30
  const gauges: Array<[number, string]> = [
    [0.78, C.violet],
    [0.64, C.blue],
    [0.9, C.cyan],
  ]
  return (
    <g>
      {gauges.map(([fraction, color], i) => (
        <Panel key={i} x={i * 158} y={0} w={144} h={100}>
          <circle cx={48} cy={50} r={30} fill="none" stroke={C.faint} strokeWidth={8} />
          <circle
            cx={48}
            cy={50}
            r={30}
            fill="none"
            stroke={color}
            strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray={`${fraction * circumference} ${circumference}`}
            transform="rotate(-90 48 50)"
          />
          <Bar x={92} y={38} w={38} h={6} />
          <Bar x={92} y={52} w={26} h={5} fill={C.skeletonSoft} />
        </Panel>
      ))}
      <Panel x={0} y={114} w={460} h={150}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.cyan} stopOpacity={0.35} />
            <stop offset="1" stopColor={C.cyan} stopOpacity={0} />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={16} y1={24 + i * 26} x2={444} y2={24 + i * 26} stroke={C.faint} />
        ))}
        <path
          d="M16 96 L60 78 L104 86 L148 58 L192 66 L236 40 L280 52 L324 34 L368 46 L412 28 L444 36 L444 110 L16 110 Z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="M16 96 L60 78 L104 86 L148 58 L192 66 L236 40 L280 52 L324 34 L368 46 L412 28 L444 36"
          fill="none"
          stroke={C.cyan}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <rect x={16} y={124} width={428} height={10} rx={5} fill={C.faint} />
        <rect x={86} y={124} width={26} height={10} rx={5} fill={C.amber} opacity={0.85} />
        <rect x={212} y={124} width={14} height={10} rx={5} fill={C.amber} opacity={0.85} />
        <rect x={334} y={124} width={32} height={10} rx={5} fill={C.amber} opacity={0.85} />
      </Panel>
    </g>
  )
}

function ErpScene() {
  const qr = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1]
  const stock = [150, 112, 176, 92, 132]
  return (
    <g>
      <Panel x={0} y={0} w={460} h={96}>
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 52 + i * 89
          const color = i % 2 ? C.cyan : C.violetSoft
          return (
            <g key={i}>
              {i < 4 ? (
                <g>
                  <line x1={x + 26} y1={48} x2={x + 61} y2={48} stroke={C.line} strokeWidth={2} />
                  <path d={`M${x + 58} 43 L${x + 64} 48 L${x + 58} 53`} fill="none" stroke={C.skeleton} strokeWidth={2} />
                </g>
              ) : null}
              <rect x={x - 22} y={26} width={44} height={44} rx={12} fill={`${color}22`} stroke={color} strokeOpacity={0.7} />
              <rect x={x - 9} y={39} width={18} height={18} rx={4} fill={color} opacity={0.55} />
            </g>
          )
        })}
      </Panel>
      <Panel x={0} y={110} w={200} h={154}>
        <Bar x={16} y={16} w={70} h={7} />
        <Bar x={16} y={30} w={46} h={5} fill={C.skeletonSoft} />
        {qr.map((filled, i) =>
          filled ? (
            <rect key={i} x={144 + (i % 5) * 8} y={14 + Math.floor(i / 5) * 8} width={7} height={7} rx={1} fill={C.violetSoft} opacity={0.8} />
          ) : null,
        )}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Bar x={16} y={70 + i * 16} w={92} h={5} fill={C.skeletonSoft} />
            <Bar x={150} y={70 + i * 16} w={34} h={5} fill={C.skeletonSoft} />
          </g>
        ))}
        <line x1={16} y1={130} x2={184} y2={130} stroke={C.line} />
        <Bar x={130} y={136} w={54} h={7} fill={C.cyan} opacity={0.75} />
      </Panel>
      <Panel x={214} y={110} w={246} h={154}>
        <Bar x={16} y={16} w={60} h={6} />
        {stock.map((width, i) => (
          <g key={i}>
            <Bar x={16} y={42 + i * 22} w={34} h={6} fill={C.skeletonSoft} />
            <rect x={60} y={40 + i * 22} width={width} height={10} rx={5} fill={i % 2 ? C.violet : C.cyan} opacity={0.65} />
          </g>
        ))}
      </Panel>
    </g>
  )
}

function VehicleScene() {
  const logs = [C.green, C.violetSoft, C.green, C.amber, C.green, C.violetSoft, C.green]
  return (
    <g>
      <Panel x={0} y={0} w={250} h={264}>
        <rect x={1} y={196} width={248} height={67} fill="rgba(148,163,184,0.05)" />
        <line x1={10} y1={230} x2={240} y2={230} stroke={C.skeleton} strokeDasharray="10 8" />
        <rect x={34} y={104} width={14} height={96} rx={3} fill="rgba(148,163,184,0.3)" />
        <rect x={46} y={112} width={150} height={9} rx={4.5} fill={C.violet} opacity={0.75} transform="rotate(-14 46 116)" />
        <rect x={198} y={92} width={22} height={36} rx={5} fill="rgba(0,212,255,0.12)" stroke={C.cyan} strokeOpacity={0.8} />
        {[14, 24, 34].map((r) => (
          <path key={r} d={`M${209 - r * 0.7} ${86 - r * 0.2} A ${r} ${r} 0 0 1 ${209 + r * 0.7} ${86 - r * 0.2}`} fill="none" stroke={C.cyan} strokeOpacity={0.55 - r / 100} strokeWidth={2} />
        ))}
        <rect x={118} y={176} width={54} height={22} rx={9} fill="rgba(96,165,250,0.22)" stroke={C.blue} strokeOpacity={0.7} />
        <rect x={98} y={192} width={96} height={30} rx={11} fill="rgba(96,165,250,0.2)" stroke={C.blue} strokeOpacity={0.8} />
        <rect x={150} y={181} width={10} height={6} rx={2} fill={C.cyan} />
        <circle cx={120} cy={224} r={9} fill="#0A0F1C" stroke={C.skeleton} strokeWidth={3} />
        <circle cx={172} cy={224} r={9} fill="#0A0F1C" stroke={C.skeleton} strokeWidth={3} />
        <Bar x={16} y={16} w={64} h={7} />
        <Bar x={16} y={30} w={40} h={5} fill={C.skeletonSoft} />
      </Panel>
      <Panel x={264} y={0} w={196} h={264}>
        <Bar x={14} y={16} w={70} h={7} />
        {logs.map((color, i) => (
          <g key={i} transform={`translate(0 ${42 + i * 30})`}>
            {color === C.amber ? <rect x={6} y={-6} width={184} height={26} rx={7} fill="rgba(245,158,11,0.08)" stroke={C.amber} strokeOpacity={0.4} /> : null}
            <rect x={14} y={0} width={28} height={14} rx={7} fill={color} opacity={0.3} />
            <rect x={20} y={5} width={16} height={4} rx={2} fill={color} />
            <Bar x={52} y={2} w={56 - (i % 3) * 8} h={5} />
            <Bar x={52} y={10} w={34} h={4} fill={C.skeletonSoft} />
            <Bar x={142} y={4} w={36} h={5} fill={C.skeletonSoft} />
          </g>
        ))}
      </Panel>
    </g>
  )
}

function HrScene() {
  const attendance = [2, 2, 2, 1, 2, 0, 0, 2, 2, 3, 2, 2, 0, 0, 2, 2, 2, 2, 1, 0, 0, 2, 3, 2, 2, 2, 0, 0, 2, 2, 2, 2, 2, 0, 0]
  const fills = [C.faint, 'rgba(148,163,184,0.28)', 'rgba(0,212,255,0.55)', 'rgba(139,92,246,0.6)']
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => {
        const col = i % 3
        const row = Math.floor(i / 3)
        return (
          <Panel key={i} x={col * 102} y={row * 90} w={92} h={80}>
            <circle cx={24} cy={26} r={13} fill={i % 2 ? 'rgba(0,212,255,0.3)' : 'rgba(139,92,246,0.35)'} />
            <circle cx={24} cy={22} r={5} fill="rgba(248,250,252,0.55)" />
            <path d="M15 34 a9 7 0 0 1 18 0" fill="rgba(248,250,252,0.45)" />
            <Bar x={44} y={20} w={36} h={5} />
            <Bar x={44} y={30} w={24} h={4} fill={C.skeletonSoft} />
            <rect x={12} y={54} width={46} height={12} rx={6} fill={i % 3 === 1 ? 'rgba(0,212,255,0.2)' : 'rgba(139,92,246,0.2)'} />
          </Panel>
        )
      })}
      <Panel x={312} y={0} w={148} h={170}>
        <Bar x={12} y={14} w={56} h={6} />
        {attendance.map((state, i) => (
          <rect key={i} x={12 + (i % 7) * 18} y={34 + Math.floor(i / 7) * 26} width={14} height={14} rx={3.5} fill={fills[state]} />
        ))}
      </Panel>
      <Panel x={0} y={186} w={460} h={78}>
        <Bar x={16} y={16} w={80} h={6} />
        {[38, 52, 30, 60, 46, 56, 42, 64, 50].map((height, i) => (
          <rect key={i} x={170 + i * 30} y={66 - height * 0.8} width={16} height={height * 0.8} rx={3} fill={i % 2 ? C.cyan : C.violet} opacity={0.6} />
        ))}
        <Bar x={16} y={36} w={110} h={10} fill={C.violet} opacity={0.5} />
        <Bar x={16} y={52} w={76} h={6} fill={C.skeletonSoft} />
      </Panel>
    </g>
  )
}

function InventoryScene() {
  const rows = [1, -1, 1, 1, -1, 1, -1]
  const levels = [90, 58, 112, 74, 40, 98]
  return (
    <g>
      <Panel x={0} y={0} w={290} h={264}>
        <Bar x={14} y={16} w={60} h={6} />
        <Bar x={150} y={16} w={30} h={6} fill={C.skeletonSoft} />
        <Bar x={210} y={16} w={40} h={6} fill={C.skeletonSoft} />
        {rows.map((direction, i) => {
          const y = 38 + i * 31
          const color = direction > 0 ? C.cyan : C.violetSoft
          return (
            <g key={i}>
              <line x1={10} y1={y - 6} x2={280} y2={y - 6} stroke={C.faint} />
              <rect x={14} y={y} width={18} height={18} rx={4} fill="rgba(148,163,184,0.16)" />
              <Bar x={42} y={y + 3} w={74 - (i % 3) * 12} h={5} />
              <Bar x={42} y={y + 12} w={44} h={4} fill={C.skeletonSoft} />
              <Bar x={150} y={y + 6} w={30} h={6} fill={C.skeletonSoft} />
              <circle cx={236} cy={y + 9} r={9} fill={color} opacity={0.16} />
              <path
                d={direction > 0 ? `M236 ${y + 13} V${y + 5} M232 ${y + 9} L236 ${y + 5} L240 ${y + 9}` : `M236 ${y + 5} V${y + 13} M232 ${y + 9} L236 ${y + 13} L240 ${y + 9}`}
                fill="none"
                stroke={color}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )
        })}
      </Panel>
      <Panel x={304} y={0} w={156} h={160}>
        <Bar x={12} y={14} w={50} h={6} />
        {levels.map((height, i) => (
          <rect key={i} x={16 + i * 22} y={144 - height} width={14} height={height} rx={3} fill={i === 4 ? C.amber : i % 2 ? C.cyan : C.violet} opacity={0.7} />
        ))}
      </Panel>
      <Panel x={304} y={174} w={156} h={90}>
        <circle cx={22} cy={24} r={5} fill={C.amber} />
        <Bar x={34} y={21} w={60} h={6} />
        <Bar x={14} y={46} w={120} h={5} fill={C.skeletonSoft} />
        <Bar x={14} y={60} w={90} h={5} fill={C.skeletonSoft} />
      </Panel>
    </g>
  )
}

interface ProjectVisualProps {
  variant: ProjectVisualVariant
  title: string
  className?: string
}

export function ProjectVisual({ variant, title, className }: ProjectVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const glowId = `glow-${uid}`
  const chartId = `chart-${uid}`

  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label={`Representative illustration of the ${title} interface`}
      className={cn('block h-full w-full', className)}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={glowId} cx="0.85" cy="0.1" r="0.7">
          <stop offset="0" stopColor={variant === 'oee' || variant === 'vehicle' ? C.cyan : C.violet} stopOpacity={0.28} />
          <stop offset="1" stopColor="#0A0F1C" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={640} height={400} fill="#0A0F1C" />
      <rect width={640} height={400} fill={`url(#${glowId})`} />
      <g transform="translate(40 34)">
        <rect width={560} height={332} rx={14} fill="#0E1426" stroke="rgba(148,163,184,0.2)" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={20 + i * 15} cy={18} r={4} fill={['#475569', '#334155', '#1E293B'][i]} />
        ))}
        <rect x={84} y={10} width={190} height={16} rx={8} fill="rgba(148,163,184,0.08)" />
        <line x1={0} y1={36} x2={560} y2={36} stroke="rgba(148,163,184,0.12)" />
        <rect x={0.5} y={36} width={64} height={295.5} fill="rgba(255,255,255,0.015)" />
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={20} y={58 + i * 34} width={24} height={8} rx={4} fill={i === 1 ? C.violet : 'rgba(148,163,184,0.18)'} opacity={i === 1 ? 0.85 : 1} />
        ))}
        <g transform="translate(84 52)">
          {variant === 'asset' ? <AssetScene /> : null}
          {variant === 'tooling' ? <ToolingScene /> : null}
          {variant === 'oee' ? <OeeScene gradientId={chartId} /> : null}
          {variant === 'erp' ? <ErpScene /> : null}
          {variant === 'vehicle' ? <VehicleScene /> : null}
          {variant === 'hr' ? <HrScene /> : null}
          {variant === 'inventory' ? <InventoryScene /> : null}
        </g>
      </g>
    </svg>
  )
}
