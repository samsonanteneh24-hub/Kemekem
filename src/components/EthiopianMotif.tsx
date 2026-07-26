import { motion } from "framer-motion";

/**
 * Decorative Ethiopian cross (የመስቀል) motif.
 * Used as a section divider or accent ornament.
 */
export function EthiopianCross({
  size = 24,
  className = "",
  animated = false,
}: {
  size?: number;
  className?: string;
  animated?: boolean;
}) {
  const content = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crossGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A8862F" />
          <stop offset="50%" stopColor="#C8A14A" />
          <stop offset="100%" stopColor="#E8C36B" />
        </linearGradient>
      </defs>
      {/* Outer cross */}
      <path
        d="M26 4 L38 4 L38 22 L56 22 L56 38 L38 38 L38 56 L26 56 L26 38 L8 38 L8 22 L26 22 Z"
        fill="url(#crossGold)"
        opacity="0.85"
      />
      {/* Inner pattern */}
      <circle cx="32" cy="30" r="6" fill="#121212" />
      <circle cx="32" cy="30" r="3" fill="url(#crossGold)" />
      {/* Decorative dots at cross arms */}
      <circle cx="32" cy="14" r="1.5" fill="#121212" opacity="0.5" />
      <circle cx="32" cy="46" r="1.5" fill="#121212" opacity="0.5" />
      <circle cx="16" cy="30" r="1.5" fill="#121212" opacity="0.5" />
      <circle cx="48" cy="30" r="1.5" fill="#121212" opacity="0.5" />
    </svg>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ rotate: -10, opacity: 0 }}
        whileInView={{ rotate: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ display: "inline-block" }}
      >
        {content}
      </motion.div>
    );
  }
  return content;
}

/**
 * A horizontal section divider with an Ethiopian cross in the center.
 * Replaces the plain gold divider for sections with cultural significance.
 */
export function CulturalDivider({
  label,
  amharic,
}: {
  label?: string;
  amharic?: string;
}) {
  return (
    <div className="flex items-center justify-center gap-3 my-2">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/40 to-gold/60" />
      <div className="flex flex-col items-center gap-1.5">
        <EthiopianCross size={20} className="text-gold" animated />
        {(label || amharic) && (
          <div className="flex items-center gap-2">
            {amharic && (
              <span className="font-ethiopic text-xs text-gold/80 tracking-wide">
                {amharic}
              </span>
            )}
            {label && amharic && (
              <span className="text-soft-gray/50 text-xs">·</span>
            )}
            {label && (
              <span className="text-[10px] uppercase tracking-[0.3em] text-soft-gray">
                {label}
              </span>
            )}
          </div>
        )}
      </div>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gold/40 to-gold/60" />
    </div>
  );
}

/**
 * Compact "kemis border" accent — a 3-4px horizontal stripe with
 * Habesha kemis colors (gold / red / green). Used as an accent
 * inside cards or as a section top border.
 */
export function KemisAccent({ className = "" }: { className?: string }) {
  return <div className={`kemis-stripe h-[3px] w-full rounded-full ${className}`} />;
}
