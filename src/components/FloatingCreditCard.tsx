import { motion } from "framer-motion";

export default function FloatingCreditCard() {
  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -20, rotateX: 10 }}
      animate={{ 
        opacity: 1, 
        rotateY: [-5, 5, -5],
        rotateX: [5, -5, 5],
        y: [0, -15, 0]
      }}
      transition={{
        opacity: { duration: 0.8 },
        rotateY: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        rotateX: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
      }}
      style={{ perspective: 1000 }}
      className="relative w-[320px] sm:w-[380px] h-[200px] sm:h-[240px]"
    >
      <div className="absolute inset-0 glass-card rounded-2xl overflow-hidden shadow-2xl">
        {/* Holographic overlay */}
        <div className="absolute inset-0 holographic opacity-40" />
        
        {/* Card content */}
        <div className="relative z-10 h-full p-6 flex flex-col justify-between">
          {/* Top row */}
          <div className="flex justify-between items-start">
            <div>
              <div className="text-xs text-muted-foreground mb-1">HUSTLE PASSPORT</div>
              <div className="font-heading font-bold text-lg gradient-text">VERIFIED</div>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-orange-500 flex items-center justify-center">
              <span className="text-xl font-bold text-background">HP</span>
            </div>
          </div>

          {/* Middle - Chip */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-9 rounded-md bg-gradient-to-br from-amber-300 to-amber-500" />
            <div className="text-muted-foreground text-sm font-mono">•••• •••• •••• 4242</div>
          </div>

          {/* Bottom row */}
          <div className="flex justify-between items-end">
            <div>
              <div className="text-xs text-muted-foreground">HOLDER</div>
              <div className="font-heading font-semibold">BRIAN KIMANI</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground">SCORE</div>
              <div className="font-heading font-bold text-success glow-success">780</div>
            </div>
          </div>
        </div>

        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-success opacity-20 blur-xl -z-10" />
      </div>
    </motion.div>
  );
}
