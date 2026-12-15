import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function ParallaxImage({
  src,
  alt,
  className = "",
  containerClassName = "",
  speed = 15, // percentage offset
  scale = 1.15,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${speed}%`, `${speed}%`]
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${containerClassName}`}>
      <motion.div
        style={{ y, scale }}
        className="absolute -inset-y-[15%] inset-x-0 w-full h-[130%]"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover ${className}`}
        />
      </motion.div>
    </div>
  );
}
