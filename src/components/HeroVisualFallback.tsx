import { cn } from '@/utils/cn'

const LAYERS = [
  { color: '#8B5CF6', offset: -84 },
  { color: '#60A5FA', offset: 0 },
  { color: '#00D4FF', offset: 84 },
]

/**
 * Lightweight CSS version of the 3D architecture stack. Shown instantly on
 * first paint, while the WebGL scene loads, and permanently on low-power
 * devices or browsers without WebGL.
 */
export function HeroVisualFallback({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('absolute inset-0 flex items-end justify-center pb-[8vh] lg:items-center lg:justify-end lg:pb-0', className)}>
      <div className="relative h-[22rem] w-[22rem] sm:h-[26rem] sm:w-[26rem] lg:mr-[7%] xl:mr-[10%]">
        {LAYERS.map((layer) => (
          <div
            key={layer.color}
            className="absolute left-1/2 top-1/2 h-44 w-60 rounded-2xl border sm:h-52 sm:w-72"
            style={{
              borderColor: `${layer.color}aa`,
              background: `linear-gradient(135deg, ${layer.color}22, rgba(14,21,40,0.85) 60%)`,
              boxShadow: `0 0 50px -12px ${layer.color}88`,
              transform: `translate(-50%, -50%) translateY(${layer.offset}px) rotateX(58deg) rotateZ(-42deg)`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
