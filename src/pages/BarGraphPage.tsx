import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Employee } from "@/data/employees";
import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, DollarSign } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import ThemeToggle from "@/components/ThemeToggle";

const barColors = [
  "hsl(174, 72%, 40%)",
  "hsl(16, 85%, 62%)",
  "hsl(45, 93%, 58%)",
  "hsl(200, 80%, 50%)",
  "hsl(280, 70%, 55%)",
  "hsl(174, 72%, 50%)",
  "hsl(16, 85%, 52%)",
  "hsl(45, 93%, 48%)",
  "hsl(200, 80%, 40%)",
  "hsl(280, 70%, 45%)",
];

const BarGraphPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const employees = (location.state?.employees as Employee[]) || [];
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const chartData = employees.slice(0, 10).map((e) => ({
    name: e.employee_name.split(" ")[0],
    salary: e.employee_salary,
    fullName: e.employee_name,
  }));

  const totalSalary = chartData.reduce((sum, d) => sum + d.salary, 0);
  const avgSalary = chartData.length ? Math.round(totalSalary / chartData.length) : 0;
  const maxSalary = chartData.length ? Math.max(...chartData.map((d) => d.salary)) : 0;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/employees")}
              className="p-2 rounded-xl hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </motion.button>
            <h1 className="text-xl font-bold font-display text-foreground">Salary Overview</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Total Payroll", value: `₹${totalSalary.toLocaleString()}`, icon: DollarSign, color: "gradient-primary" },
            { label: "Average Salary", value: `₹${avgSalary.toLocaleString()}`, icon: TrendingUp, color: "gradient-secondary" },
            { label: "Highest Salary", value: `₹${maxSalary.toLocaleString()}`, icon: TrendingUp, color: "gradient-primary" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-card rounded-2xl p-5 shadow-card border border-border"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center shadow-sm`}>
                  <stat.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-lg font-bold font-display text-foreground">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-2xl shadow-elevated border border-border p-6"
        >
          <h2 className="font-display font-bold text-lg text-foreground mb-1">
            Top 10 Employee Salaries
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            Hover over bars for details
          </p>

          <div className="w-full h-[400px] sm:h-[500px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 20, left: 20, bottom: 60 }}>
                <defs>
                  {barColors.map((color, i) => (
                    <linearGradient key={i} id={`barGrad${i}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={color} stopOpacity={1} />
                      <stop offset="100%" stopColor={color} stopOpacity={0.6} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis
                  dataKey="name"
                  angle={-45}
                  textAnchor="end"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <YAxis
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  cursor={{ fill: "hsl(var(--muted))", opacity: 0.3 }}
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    boxShadow: "0 8px 32px -8px rgba(0,0,0,0.15)",
                    color: "hsl(var(--foreground))",
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, "Salary"]}
                  labelFormatter={(label: string) => {
                    const item = chartData.find((d) => d.name === label);
                    return item?.fullName || label;
                  }}
                />
                <Bar
                  dataKey="salary"
                  radius={[8, 8, 0, 0]}
                  onMouseEnter={(_, i) => setHoveredBar(i)}
                  onMouseLeave={() => setHoveredBar(null)}
                  animationDuration={1200}
                  animationEasing="ease-out"
                >
                  {chartData.map((_, i) => (
                    <Cell
                      key={i}
                      fill={`url(#barGrad${i % barColors.length})`}
                      opacity={hoveredBar === null || hoveredBar === i ? 1 : 0.4}
                      style={{ transition: "opacity 0.3s ease" }}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BarGraphPage;
