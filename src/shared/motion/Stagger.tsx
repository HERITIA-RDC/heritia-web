import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { heritiaMotion } from "./heritiaMotion";

const groupVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: heritiaMotion.reveal.stagger,
      delayChildren: 0.06,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: heritiaMotion.reveal.distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: heritiaMotion.duration.reveal,
      ease: heritiaMotion.ease.calm,
    },
  },
};

export function StaggerContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const canAnimate = !reducedMotion && typeof IntersectionObserver !== "undefined";

  return (
    <motion.div
      className={className}
      variants={groupVariants}
      initial={canAnimate ? "hidden" : false}
      whileInView={canAnimate ? "visible" : undefined}
      viewport={{ once: true, amount: 0.08 }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children }: { children: ReactNode }) {
  return <motion.div variants={itemVariants} className="min-w-0">{children}</motion.div>;
}
