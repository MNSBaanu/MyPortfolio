import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const orbs = [
  { strength: 60, position: '-right-24 -top-24', size: 'h-[30rem] w-[30rem]', color: 'bg-emerald-300/50 dark:bg-emerald-500/20', drift: 'bg-orb-a' },
  { strength: -45, position: '-bottom-32 -left-24', size: 'h-[26rem] w-[26rem]', color: 'bg-emerald-200/50 dark:bg-emerald-600/20', drift: 'bg-orb-b' },
  { strength: 90, position: 'left-1/3 top-1/2', size: 'h-80 w-80', color: 'bg-green-300/40 dark:bg-green-500/15', drift: 'bg-orb-a [animation-delay:-7s]' },
]

export default function BackgroundOrbs() {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 40, damping: 18 })
  const smoothY = useSpring(pointerY, { stiffness: 40, damping: 18 })

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointerX.set(event.clientX / window.innerWidth - 0.5)
      pointerY.set(event.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [pointerX, pointerY])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      {orbs.map((orb) => (
        <Orb key={orb.position} orb={orb} smoothX={smoothX} smoothY={smoothY} />
      ))}
    </div>
  )
}

type OrbProps = {
  orb: (typeof orbs)[number]
  smoothX: ReturnType<typeof useSpring>
  smoothY: ReturnType<typeof useSpring>
}

function Orb({ orb, smoothX, smoothY }: OrbProps) {
  const x = useTransform(smoothX, (value) => value * orb.strength * 2)
  const y = useTransform(smoothY, (value) => value * orb.strength * 2)

  return (
    <motion.div style={{ x, y }} className={`absolute ${orb.position} ${orb.size}`}>
      <span className={`${orb.drift} block h-full w-full rounded-full blur-3xl ${orb.color}`} />
    </motion.div>
  )
}
