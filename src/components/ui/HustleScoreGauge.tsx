import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HustleScoreGaugeProps {
  score: number;
  maxScore?: number;
  size?: "sm" | "md" | "lg";
}

export default function HustleScoreGauge({ score, maxScore = 900, size = "lg" }: HustleScoreGaugeProps) {
  const percentage = (score / maxScore) * 100;
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const sizes = {
    sm: { width: 120, strokeWidth: 8, fontSize: "text-xl" },
    md: { width: 180, strokeWidth: 10, fontSize: "text-3xl" },
    lg: { width: 240, strokeWidth: 12, fontSize: "text-5xl" },
  };

  const { width, strokeWidth, fontSize } = sizes[size];

  return (
    <div className="relative flex items-center justify-center" style={{ width, height: width }}>
      <svg
        className="transform -rotate-90"
        width={width}
        height={width}
        viewBox="0 0 200 200"
      >
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke="hsl(var(--secondary))"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <motion.circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="drop-shadow-[0_0_10px_hsl(var(--success))]"
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--success))" />
            <stop offset="100%" stopColor="hsl(142, 71%, 45%)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className={cn("font-heading font-bold text-success", fontSize)}
        >
          {score}
        </motion.span>
        <span className="text-muted-foreground text-sm">/ {maxScore}</span>
        <span className="text-success text-xs mt-1 font-medium">HUSTLE SCORE</span>
      </div>
    </div>
  );
}
