import { useRef } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { CodeXml, Gamepad2, ChartNoAxesColumn } from 'lucide-react';

export default function Penguin() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 100, damping: 19 };
  const dx = useSpring(x, spring);
  const dy = useSpring(y, spring);
  const backX = useTransform(dx, v => -v * 1.4);
  const backY = useTransform(dy, v => -v * 1.4);
  const drift = useTransform(dx, v => v * .22);

  return (
    <div className="penguin-scene" aria-hidden="true" ref={ref}
      data-running={visible && !reduced}
      onPointerMove={event => {
        if (reduced || event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set(((event.clientX - box.left) / box.width - .5) * 22);
        y.set(((event.clientY - box.top) / box.height - .5) * 16);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      <div className="scene-glow" />
      <motion.div className="orbit-plane" style={{ x: backX, y: backY }}>
        <div className="orbit orbit-a"><i/><i/></div>
        <div className="orbit orbit-b"><i/></div>
        <div className="orbit orbit-c" />
        <span className="orbit-tag tag-code"><CodeXml/></span>
        <span className="orbit-tag tag-chart"><ChartNoAxesColumn/></span>
        <span className="orbit-tag tag-game"><Gamepad2/></span>
      </motion.div>
      <div className="scene-shadow" />
      <motion.div className="penguin" style={{ x: dx, y: dy, rotate: drift }}>
        <img src="/portfolio/penguin.webp" fetchPriority="high" width="1040" height="1040" alt="" draggable="false" />
      </motion.div>
    </div>
  );
}
