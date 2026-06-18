import { Section } from '@/components/Section';
import { CodeBlock } from '@/components/CodeBlock';
import { Callout } from '@/components/Callout';
import { motion } from 'framer-motion';
import { useState, type CSSProperties } from 'react';

const REPEAT_MODES = [
  {
    label: 'repeat',
    desc: 'Tiles across and down. This is the default.',
    css: 'background-repeat: repeat;',
    backgroundSize: '64px 64px',
  },
  {
    label: 'no-repeat',
    desc: 'Draws one copy only. Useful for hero images.',
    css: 'background-repeat: no-repeat;',
    backgroundSize: '78px 78px',
  },
  {
    label: 'repeat-x',
    desc: 'Repeats horizontally in one row.',
    css: 'background-repeat: repeat-x;',
    backgroundSize: '64px 64px',
  },
  {
    label: 'repeat-y',
    desc: 'Repeats vertically in one column.',
    css: 'background-repeat: repeat-y;',
    backgroundSize: '64px 64px',
  },
  {
    label: 'space',
    desc: 'Adds gaps so tiles fit without clipping.',
    css: 'background-repeat: space;',
    backgroundSize: '58px 58px',
  },
  {
    label: 'round',
    desc: 'Resizes tiles slightly so they fit exactly.',
    css: 'background-repeat: round;',
    backgroundSize: '70px 70px',
  },
] as const;

type RepeatMode = (typeof REPEAT_MODES)[number];

export function BgRepeatSection() {
  const [activeMode, setActiveMode] = useState<RepeatMode>(REPEAT_MODES[0]);
  const previewStyle: CSSProperties = {
    backgroundImage: 'url(/assets/repeat-flower.png)',
    backgroundRepeat: activeMode.label,
    backgroundPosition: 'top left',
    backgroundSize: activeMode.backgroundSize,
    backgroundColor: 'var(--bg-primary)',
    borderColor: 'var(--border-medium)',
  };

  return (
    <Section id="bg-repeat" className="section-gradient-2">
      <h2
        className="text-3xl md:text-[40px] font-semibold leading-tight mb-4"
        style={{ fontFamily: 'Outfit, sans-serif', color: 'var(--text-primary)' }}
      >
        background-repeat
      </h2>
      <p className="text-base md:text-lg leading-relaxed mb-10 max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
        By default, background images tile until the element is filled. The <code className="font-mono text-sm px-1.5 py-0.5 rounded" style={{ background: 'var(--bg-elevated)' }}>background-repeat</code> property controls whether that image repeats on both axes, one axis, not at all, or adjusts itself to fit cleanly.
      </p>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-8 items-start mb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="rounded-2xl border p-4 md:p-5"
          style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
        >
          <div
            className="min-h-[280px] md:min-h-[360px] rounded-xl border overflow-hidden transition-all duration-300"
            style={previewStyle}
            aria-label={`Live background-repeat preview for ${activeMode.label}`}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.1 }}
          className="rounded-2xl border p-5"
          style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
        >
          <span className="text-xs font-medium uppercase tracking-[0.08em] block mb-3" style={{ color: 'var(--text-muted)' }}>
            Try each value
          </span>
          <div className="grid grid-cols-2 gap-2 mb-5">
            {REPEAT_MODES.map((mode) => {
              const isActive = mode.label === activeMode.label;

              return (
                <button
                  key={mode.label}
                  onClick={() => setActiveMode(mode)}
                  className="min-h-10 rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200"
                  style={{
                    background: isActive ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                    borderColor: isActive ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                  }}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
            {activeMode.desc}
          </p>
          <CodeBlock
            code={`.box {
  background: url('tile.png');
  background-size: ${activeMode.backgroundSize};
  ${activeMode.css}
}`}
          />
        </motion.div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {REPEAT_MODES.map((mode, i) => (
          <motion.div
            key={mode.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: i * 0.1 }}
            className="rounded-xl border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
          >
            <div
              className="w-full aspect-[4/3] rounded-lg border overflow-hidden mb-4"
              style={{
                backgroundImage: 'url(/assets/repeat-flower.png)',
                backgroundRepeat: mode.label,
                backgroundPosition: 'top left',
                backgroundSize: mode.backgroundSize,
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-medium)',
              }}
            />
            <h4 className="font-semibold text-sm mb-1" style={{ fontFamily: 'Outfit, sans-serif', color: 'var(--text-primary)' }}>
              {mode.label}
            </h4>
            <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
              {mode.desc}
            </p>
            <CodeBlock code={mode.css} />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <Callout>
          Use <code className="font-mono text-sm">no-repeat</code> when one image should behave like a poster, <code className="font-mono text-sm">repeat</code> for seamless textures, <code className="font-mono text-sm">repeat-x</code> or <code className="font-mono text-sm">repeat-y</code> for borders, and <code className="font-mono text-sm">space</code> or <code className="font-mono text-sm">round</code> when you want the pattern to end cleanly at the edges.
        </Callout>
      </motion.div>
    </Section>
  );
}
