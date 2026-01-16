import { motion } from "framer-motion";
import { TrendingUp, Wallet, Target, ArrowUpRight } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import Navigation from "@/components/Navigation";
import GlassCard from "@/components/ui/GlassCard";
import HustleScoreGauge from "@/components/ui/HustleScoreGauge";

const revenueData = [
  { month: "Aug", amount: 85000 },
  { month: "Sep", amount: 120000 },
  { month: "Oct", amount: 95000 },
  { month: "Nov", amount: 180000 },
  { month: "Dec", amount: 220000 },
  { month: "Jan", amount: 250000 },
];

const stats = [
  {
    label: "Monthly Flow",
    value: "KES 250,000",
    change: "+22%",
    icon: Wallet,
    color: "text-primary",
  },
  {
    label: "Reliability Score",
    value: "94%",
    change: "+5%",
    icon: Target,
    color: "text-success",
  },
  {
    label: "Projected Limit",
    value: "KES 1.5M",
    change: "+18%",
    icon: TrendingUp,
    color: "text-accent",
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Background */}
      <div className="fixed inset-0 grid-pattern opacity-30" />
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-success/5 rounded-full blur-[100px]" />
      
      <Navigation />

      <main className="relative z-10 container mx-auto px-4 pt-8 pb-24 sm:pt-24">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-heading text-2xl sm:text-3xl font-bold mb-2">
            Mambo, Brian 👋
          </h1>
          <p className="text-muted-foreground">
            Your hustle is looking strong today. Keep grinding!
          </p>
        </motion.div>

        {/* Score Section */}
        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          {/* Hustle Score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex-shrink-0"
          >
            <GlassCard hover={false} className="flex flex-col items-center py-8">
              <HustleScoreGauge score={780} />
              <div className="mt-4 flex items-center gap-2 text-success">
                <ArrowUpRight size={16} />
                <span className="text-sm font-medium">+45 points this month</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Stats Cards */}
          <div className="flex-1 grid sm:grid-cols-3 gap-4">
            {stats.map((stat, index) => (
              <GlassCard key={stat.label} delay={0.3 + index * 0.1}>
                <div className="flex items-start justify-between mb-4">
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  <span className="text-success text-sm font-medium flex items-center gap-1">
                    <ArrowUpRight size={14} />
                    {stat.change}
                  </span>
                </div>
                <div className="font-heading text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <GlassCard hover={false}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-heading text-xl font-semibold mb-1">Revenue Growth</h2>
                <p className="text-muted-foreground text-sm">Last 6 months performance</p>
              </div>
              <div className="text-right">
                <div className="font-heading text-2xl font-bold text-success">KES 1,250,000</div>
                <div className="text-sm text-muted-foreground">Total Revenue</div>
              </div>
            </div>
            
            <div className="h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="hsl(160, 84%, 39%)" />
                      <stop offset="100%" stopColor="hsl(142, 71%, 45%)" />
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="month" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(217, 33%, 17%)',
                      border: '1px solid hsla(0, 0%, 100%, 0.1)',
                      borderRadius: '12px',
                      color: 'hsl(210, 40%, 98%)',
                    }}
                    formatter={(value: number) => [`KES ${value.toLocaleString()}`, 'Revenue']}
                  />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="url(#lineGradient)"
                    strokeWidth={3}
                    dot={{ fill: 'hsl(160, 84%, 39%)', strokeWidth: 0, r: 4 }}
                    activeDot={{ r: 6, fill: 'hsl(160, 84%, 39%)', stroke: 'hsl(160, 84%, 39%)', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>
      </main>
    </div>
  );
}
