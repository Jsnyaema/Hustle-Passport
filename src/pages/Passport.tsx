import { motion } from "framer-motion";
import { Share2, Copy, Send, CheckCircle2, Verified } from "lucide-react";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import { toast } from "@/hooks/use-toast";

const trustLogos = ["AWS", "OpenAI", "Google Cloud"];

export default function Passport() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://passport.hustle.app/brian-kimani-verified");
    setCopied(true);
    toast({
      title: "Link Copied!",
      description: "Share this link with embassies or banks.",
    });
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background */}
      <div className="fixed inset-0 grid-pattern opacity-30" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px]" />
      
      <Navigation />

      <main className="relative z-10 container mx-auto px-4 pt-8 pb-24 sm:pt-24 max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="font-heading text-2xl sm:text-3xl font-bold mb-2">
            Your <span className="gradient-text">Hustle Passport</span>
          </h1>
          <p className="text-muted-foreground">
            A verified proof of your financial identity
          </p>
        </motion.div>

        {/* The Passport Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="mb-8"
        >
          <div className="relative aspect-[1.6/1] max-w-md mx-auto">
            {/* Card Container */}
            <div className="absolute inset-0 glass-card rounded-2xl overflow-hidden shadow-2xl border border-border/50">
              {/* Holographic Overlay */}
              <div className="absolute inset-0 holographic opacity-30" />
              
              {/* Matte black base */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-secondary/80" />

              {/* Card Content */}
              <div className="relative h-full p-6 flex flex-col justify-between">
                {/* Top Section */}
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-xs text-muted-foreground tracking-widest mb-1">HUSTLE PASSPORT</div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-lg font-bold">VERIFIED</span>
                      <Verified className="w-5 h-5 text-primary fill-primary" />
                    </div>
                  </div>
                  
                  {/* User Avatar */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                    BK
                  </div>
                </div>

                {/* Middle Section */}
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-muted-foreground">HOLDER NAME</div>
                    <div className="font-heading text-xl font-bold">BRIAN KIMANI</div>
                  </div>
                  <div className="flex gap-8">
                    <div>
                      <div className="text-xs text-muted-foreground">ROLE</div>
                      <div className="text-sm font-medium">Full Stack Developer</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">LOCATION</div>
                      <div className="text-sm font-medium">Nairobi, KE</div>
                    </div>
                  </div>
                </div>

                {/* Bottom Section */}
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-xs text-muted-foreground">TOTAL NET WORTH</div>
                    <div className="font-heading text-2xl font-bold gradient-text">KES 1,250,000</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">HUSTLE SCORE</div>
                    <div className="font-heading text-2xl font-bold text-success">780</div>
                  </div>
                </div>
              </div>

              {/* Subtle corner decorations */}
              <div className="absolute top-4 right-4 w-20 h-20 border border-border/30 rounded-full opacity-50" />
              <div className="absolute bottom-4 left-4 w-16 h-16 border border-primary/20 rounded-full opacity-30" />
            </div>

            {/* Glow effect behind card */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent/10 to-success/20 blur-2xl -z-10 rounded-3xl" />
          </div>
        </motion.div>

        {/* Share Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <GlassCard hover={false}>
            <h2 className="font-heading text-lg font-semibold mb-4 flex items-center gap-2">
              <Share2 size={20} className="text-primary" />
              Share Your Passport
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <GradientButton onClick={handleCopyLink} className="w-full justify-center">
                {copied ? (
                  <>
                    <CheckCircle2 size={18} className="mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={18} className="mr-2" />
                    Copy Link for Embassy
                  </>
                )}
              </GradientButton>
              <GradientButton variant="accent" className="w-full justify-center">
                <Send size={18} className="mr-2" />
                Send to Bank
              </GradientButton>
            </div>
          </GlassCard>
        </motion.div>

        {/* Trust Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-4">Verified & Secured by</p>
          <div className="flex justify-center gap-8">
            {trustLogos.map((logo) => (
              <div
                key={logo}
                className="text-muted-foreground/50 font-heading font-bold text-sm tracking-wider"
              >
                {logo}
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
