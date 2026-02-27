import { useLocation, useNavigate } from "react-router-dom";
import { Employee } from "@/data/employees";
import { motion } from "framer-motion";
import { ArrowLeft, Camera, Mail, Phone, MapPin, Calendar, Briefcase, DollarSign, User as UserIcon } from "lucide-react";

const EmployeeDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const employee = location.state?.employee as Employee | undefined;

  if (!employee) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Employee not found</p>
          <button onClick={() => navigate("/employees")} className="gradient-primary text-primary-foreground px-6 py-2 rounded-xl">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const details = [
    { icon: Mail, label: "Email", value: employee.email || "N/A" },
    { icon: Phone, label: "Phone", value: employee.phone || "N/A" },
    { icon: MapPin, label: "City", value: employee.city || "N/A" },
    { icon: Briefcase, label: "Department", value: employee.department || "N/A" },
    { icon: DollarSign, label: "Salary", value: `₹${employee.employee_salary?.toLocaleString()}` },
    { icon: UserIcon, label: "Age", value: `${employee.employee_age} years` },
    { icon: Calendar, label: "Joined", value: employee.joining_date || "N/A" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10" />
        <div className="max-w-3xl mx-auto px-4 pt-6 pb-20 relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/employees")}
            className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-6"
          >
            <div className="w-24 h-24 rounded-2xl gradient-primary flex items-center justify-center text-primary-foreground font-bold font-display text-3xl shadow-primary">
              {getInitials(employee.employee_name)}
            </div>
            <div>
              <h1 className="text-3xl font-bold font-display" style={{ color: "hsl(0 0% 100%)" }}>
                {employee.employee_name}
              </h1>
              <p style={{ color: "hsl(210 20% 80%)" }} className="text-lg">{employee.department || "General"}</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Details Card */}
      <div className="max-w-3xl mx-auto px-4 pt-16 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl shadow-elevated border border-border p-6"
        >
          <h2 className="font-display font-bold text-lg text-foreground mb-4">Employee Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {details.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <d.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{d.label}</p>
                  <p className="font-medium text-foreground">{d.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/camera", { state: { employee } })}
            className="mt-6 w-full py-3 gradient-secondary text-secondary-foreground rounded-xl font-semibold text-lg flex items-center justify-center gap-2 shadow-sm"
          >
            <Camera className="w-5 h-5" />
            Capture Photo
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default EmployeeDetails;