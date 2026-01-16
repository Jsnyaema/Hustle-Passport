import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, CheckCircle2, ExternalLink } from "lucide-react";
import confetti from "canvas-confetti";
import Navigation from "@/components/Navigation";
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import MatrixRain from "@/components/MatrixRain";
import { Progress } from "@/components/ui/progress";

const gigPlatforms = [
  { name: "Upwork", color: "from-green-500 to-green-600", connected: true },
  { name: "Fiverr", color: "from-green-400 to-emerald-500", connected: false },
  { name: "Bold Cashers", color: "from-purple-500 to-primary", connected: false },
];

export default function ConnectorHub() {
  const [isScanning, setIsScanning] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [profileStrength, setProfileStrength] = useState(40);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    startScanning();
  }, []);

  const startScanning = () => {
    setIsScanning(true);
  };

  const handleScanComplete = () => {
    setIsScanning(false);
    setUploadComplete(true);
    setProfileStrength(75);
    
    // Confetti explosion!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#8B5CF6', '#10B981', '#F59E0B'],
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence>
        {isScanning && <MatrixRain isActive={isScanning} onComplete={handleScanComplete} />}
      </AnimatePresence>

      {/* Background */}
      <div className="fixed inset-0 grid-pattern opacity-30" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />
      
      <Navigation />

      <main className="relative z-10 container mx-auto px-4 pt-8 pb-24 sm:pt-24 max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="font-heading text-2xl sm:text-3xl font-bold mb-2">
            Connector Hub
          </h1>
          <p className="text-muted-foreground">
            Link your income sources to build your financial passport
          </p>
        </motion.div>

        {/* Profile Strength */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <GlassCard hover={false}>
            <div className="flex items-center justify-between mb-3">
              <span className="font-heading font-semibold">Profile Strength</span>
              <span className="text-primary font-bold">{profileStrength}%</span>
            </div>
            <Progress value={profileStrength} className="h-3" />
            <p className="text-muted-foreground text-sm mt-3">
              {profileStrength < 50 
                ? "Add more data sources to boost your score!"
                : profileStrength < 80 
                  ? "Great progress! A few more connections will maximize your profile."
                  : "Excellent! Your profile is strong and ready for verification."}
            </p>
          </GlassCard>
        </motion.div>

        {/* Upload Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
            className={`
              relative overflow-hidden rounded-2xl p-8 text-center transition-all duration-300
              ${isDragOver 
                ? 'neon-border bg-primary/10 scale-[1.02]' 
                : 'border-2 border-dashed border-border hover:border-primary/50 hover:bg-secondary/30'
              }
            `}
          >
            {uploadComplete ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-4"
              >
                <CheckCircle2 className="w-16 h-16 text-success mx-auto mb-4" />
                <h3 className="font-heading text-xl font-semibold mb-2">Upload Complete!</h3>
                <p className="text-muted-foreground">
                  Your M-Pesa statement has been analyzed successfully.
                </p>
              </motion.div>
            ) : (
              <>
                <Upload className={`w-12 h-12 mx-auto mb-4 transition-colors ${isDragOver ? 'text-primary' : 'text-muted-foreground'}`} />
                <h3 className="font-heading text-lg font-semibold mb-2">
                  Drop M-Pesa Statement PDF Here
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  or click to browse your files
                </p>
                <GradientButton onClick={startScanning} size="sm">
                  <FileText className="mr-2" size={16} />
                  Select PDF
                </GradientButton>
              </>
            )}
          </div>
        </motion.div>

        {/* Gig Platforms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="font-heading text-xl font-semibold mb-4">Connect Gig Platforms</h2>
          <div className="grid gap-4">
            {gigPlatforms.map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <GlassCard className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${platform.color} flex items-center justify-center`}>
                      <span className="text-white font-bold text-lg">
                        {platform.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-heading font-semibold">{platform.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {platform.connected ? "Connected" : "Not connected"}
                      </div>
                    </div>
                  </div>
                  {platform.connected ? (
                    <span className="flex items-center gap-2 text-success text-sm font-medium">
                      <CheckCircle2 size={16} />
                      Synced
                    </span>
                  ) : (
                    <GradientButton size="sm" variant="outline">
                      <ExternalLink size={14} className="mr-1" />
                      Connect
                    </GradientButton>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
