
import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { twMerge } from "tailwind-merge";

interface FadeInUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export const FadeInUp: React.FC<FadeInUpProps> = ({
  children,
  className,
  delay = 0.1,
  duration = 0.6,
}) => {
  const ref = useRef(null);
  const controls = useAnimation();
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      transition={{ duration, delay }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
      className={twMerge("", className)}
    >
      {children}
    </motion.div>
  );
};
