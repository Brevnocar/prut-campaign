import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';

type AccordionProps = {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  label?: string;
};

export function Accordion({ title, children, defaultOpen = false, label }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gold/30">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
        aria-expanded={open}
      >
        <span className="flex items-baseline gap-3">
          {label && (
            <span className="font-ui text-[9px] uppercase tracking-[0.18em] text-gold-dim">{label}</span>
          )}
          <span className="font-display text-[21px] font-semibold leading-tight text-ink">{title}</span>
        </span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-burgundy transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5 pr-8 font-body text-[15px] leading-relaxed text-graphite/85">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
