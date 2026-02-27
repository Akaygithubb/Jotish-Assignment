import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Employee, employeeDataset } from "@/data/employees";
import { motion } from "framer-motion";
import { BarChart3, MapPin, LogOut, Search, Users } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const EmployeeList = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/");
      return;
    }

    const fetchData = async () => {
      try {
        const res = await fetch("https://backend.jotish.in/backend_dev/gettabledata.php");
        const json = await res.json();
        if (json?.data && Array.isArray(json.data)) {
          setEmployees(json.data.map((e: any, i: number) => ({
            ...e,
            city: employeeDataset[i % employeeDataset.length]?.city || "Mumbai",
            department: employeeDataset[i % employeeDataset.length]?.department || "General",
            email: employeeDataset[i % employeeDataset.length]?.email || "",
            phone: employeeDataset[i % employeeDataset.length]?.phone || "",
            joining_date: employeeDataset[i % employeeDataset.length]?.joining_date || "",
          })));
        } else {
          setEmployees(employeeDataset);
        }
      } catch {
        setEmployees(employeeDataset);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [isAuthenticated, navigate]);

  const filtered = employees.filter((e) =>
    e.employee_name.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const colors = [
    "from-primary to-primary/70",
    "from-secondary to-secondary/70",
    "from-accent to-accent/70",
    "hsl(280 70% 55%)",
    "hsl(200 80% 50%)",
  ];

  const getAvatarBg = (i: number) => {
    const bgColors = [
      "bg-primary", "bg-secondary", "bg-accent",
      "bg-primary/80", "bg-secondary/80",
    ];
    return bgColors[i % bgColors.length];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground font-medium">Loading employees...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-primary">
              <Users className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold font-display text-foreground">EmpDash</h1>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/bar-graph", { state: { employees } })}
              className="px-4 py-2 gradient-secondary text-secondary-foreground rounded-xl font-medium text-sm shadow-sm flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Salary Chart</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/map", { state: { employees } })}
              className="px-4 py-2 bg-accent text-accent-foreground rounded-xl font-medium text-sm shadow-sm flex items-center gap-2"
            >
              <MapPin className="w-4 h-4" />
              <span className="hidden sm:inline">Map View</span>
            </motion.button>
            <ThemeToggle />
            <button
              onClick={handleLogout}
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Search */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-ring/20 outline-none transition-all shadow-card text-foreground"
          />
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          Showing {filtered.length} of {employees.length} employees
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((emp, i) => (
            <motion.div
              key={emp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              whileHover={{ y: -4, scale: 1.01 }}
              onClick={() => navigate(`/employee/${emp.id}`, { state: { employee: emp } })}
              className="bg-card rounded-2xl p-5 shadow-card hover:shadow-elevated transition-all cursor-pointer border border-border group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl ${getAvatarBg(i)} flex items-center justify-center text-primary-foreground font-bold font-display text-lg shadow-sm group-hover:scale-110 transition-transform`}>
                  {getInitials(emp.employee_name)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground font-display truncate">
                    {emp.employee_name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{emp.department || "General"}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Salary</p>
                  <p className="font-bold text-primary font-display">
                    ₹{emp.employee_salary?.toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Age</p>
                  <p className="font-semibold text-foreground">{emp.employee_age}</p>
                </div>
                {emp.city && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    {emp.city}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;
