import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #E0E7FF 0%, #F8F9FB 40%, #EDE9FE 70%, #F8F9FB 100%)',
      }}
    >
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="gradient-blob-1 absolute top-[-80px] left-0 md:top-[-100px] md:left-[-100px] w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full opacity-60"
          style={{ filter: 'blur(100px)' }}
        />
        <div
          className="gradient-blob-2 absolute top-[30%] right-0 md:right-[-100px] w-[260px] h-[260px] md:w-[500px] md:h-[500px] rounded-full opacity-50"
          style={{ filter: 'blur(100px)' }}
        />
        <div
          className="gradient-blob-3 absolute bottom-[10%] left-[15%] md:left-[30%] w-[240px] h-[240px] md:w-[400px] md:h-[400px] rounded-full opacity-40"
          style={{ filter: 'blur(100px)' }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-[700px] mx-auto px-5 text-center"
      >
        {/* Brand Logo */}
        <motion.div variants={itemVariants} className="mb-8 flex justify-center">
          <img
            src="/assets/cat-logo.png"
            alt="CATStudio logo"
            className="h-14 w-auto object-contain opacity-90"
          />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-xs font-medium uppercase tracking-[0.15em] mb-6"
          style={{ color: 'var(--accent-tertiary)', fontFamily: 'Inter, sans-serif' }}
        >
          CATStudio
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-[56px] font-bold leading-[1.1] tracking-tight mb-6"
          style={{ fontFamily: 'Outfit, sans-serif', color: 'var(--text-primary)' }}
        >
          Why Use Backgrounds Instead of{' '}
          <code className="font-mono text-[0.85em] px-2 py-1 rounded-md" style={{ background: 'var(--bg-secondary)' }}>
            &lt;img&gt;
          </code>
          ?
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg leading-relaxed max-w-[600px] mx-auto"
          style={{ color: 'var(--text-secondary)' }}
        >
          The <code className="font-mono text-sm px-1.5 py-0.5 rounded" style={{ background: 'var(--bg-secondary)', color: 'var(--accent-tertiary)' }}>background</code> property is one of the most powerful tools in CSS. It lets you layer images, patterns, and gradients behind your content — giving you complete control over sizing, positioning, and blending. Let's master it.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-16 flex flex-col items-center"
        >
          <ChevronDown
            size={20}
            className="animate-[bounce-gentle_2s_ease-in-out_infinite]"
            style={{ color: 'var(--text-muted)' }}
          />
          <span className="text-xs mt-2 font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Scroll to explore
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
