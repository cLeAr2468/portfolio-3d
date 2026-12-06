import { motion, useScroll, useTransform } from 'framer-motion'

export default function ScrollShapes() {
  const { scrollYProgress } = useScroll()
  const rotateA = useTransform(scrollYProgress, [0, 1], [0, 220])
  const rotateB = useTransform(scrollYProgress, [0, 1], [25, -180])
  const yA = useTransform(scrollYProgress, [0, 1], [0, 300])
  const yB = useTransform(scrollYProgress, [0, 1], [0, -220])

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden [perspective:900px]" aria-hidden="true">
      <motion.div
        style={{ rotateX: rotateA, rotateY: rotateB, y: yA }}
        className="absolute top-[18%] right-[4%] hidden lg:block"
      >
        <div className="relative h-24 w-24 [transform-style:preserve-3d]">
          <div className="absolute inset-0 rounded-2xl border border-accent/25 bg-accent/[0.04] backdrop-blur-[1px] [transform:translateZ(20px)]" />
          <div className="absolute inset-0 rounded-2xl border border-accent-2/20 bg-accent-2/[0.03] [transform:rotateY(90deg)_translateZ(20px)]" />
          <div className="absolute inset-0 rounded-2xl border border-border-light/40 [transform:rotateX(90deg)_translateZ(20px)]" />
        </div>
      </motion.div>

      <motion.div
        style={{ rotateZ: rotateB, rotateX: rotateA, y: yB }}
        className="absolute bottom-[14%] left-[3%] hidden lg:block"
      >
        <div className="relative h-28 w-28 [transform-style:preserve-3d]">
          <div className="absolute inset-0 rounded-full border border-accent/20" />
          <div className="absolute inset-[10px] rounded-full border border-accent-2/20 [transform:translateZ(18px)]" />
          <div className="absolute inset-0 rounded-full border border-border-light/30 [transform:rotateX(70deg)]" />
          <div className="absolute inset-0 rounded-full border border-border-light/30 [transform:rotateY(70deg)]" />
        </div>
      </motion.div>
    </div>
  )
}
