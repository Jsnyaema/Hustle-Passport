import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Shield, TrendingUp } from "lucide-react";
import FloatingCreditCard from "@/components/FloatingCreditCard";
import GradientButton from "@/components/ui/GradientButton";
import GlassCard from "@/components/ui/GlassCard";
import Navigation from "@/components/Navigation";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Analysis",
    description: "Transform M-Pesa statements into verified income proof"
  },
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description: "Your data encrypted with industry-leading protocols"
  },
  {
    icon: TrendingUp,
    title: "Build Your Score",
    description: "Improve creditworthiness with every transaction"
  }
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 grid-pattern opacity-50" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
      
      <Navigation />

      <main className="relative z-10 container mx-auto px-4 pt-8 pb-24 sm:pt-24">
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left max-w-xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm text-muted-foreground">Trusted by 10,000+ hustlers</span>
            </motion.div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Your <span className="gradient-text">Hustle.</span><br />
              Your <span className="gradient-text-accent">Data.</span><br />
              Your <span className="text-success">Credit.</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto lg:mx-0">
              Turn your M-Pesa logs into a passport for global visas and loans. 
              Unlock opportunities you never knew existed.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/dashboard">
                <GradientButton size="lg" className="w-full sm:w-auto">
                  Unlock My Passport
                  <ArrowRight className="inline ml-2" size={20} />
                </GradientButton>
              </Link>
              <Link to="/connect">
                <GradientButton variant="outline" size="lg" className="w-full sm:w-auto">
                  See How It Works
                </GradientButton>
              </Link>
            </div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-10 pt-8 border-t border-border/50"
            >
              <p className="text-sm text-muted-foreground mb-3">Trusted by freelancers in</p>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                {["Westlands", "Roysambu", "Kilimani", "CBD"].map((location) => (
                  <span key={location} className="glass-card px-3 py-1 text-sm text-foreground">
                    {location}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Floating Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex-1 flex justify-center"
          >
            <FloatingCreditCard />
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-2xl sm:text-3xl font-bold text-center mb-12"
          >
            Why <span className="gradient-text">Hustle Passport</span>?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <GlassCard key={feature.title} delay={index * 0.1}>
                <feature.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-heading font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </GlassCard>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
