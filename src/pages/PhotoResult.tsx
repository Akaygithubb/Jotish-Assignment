import { useLocation, useNavigate } from "react-router-dom";
import { Employee } from "@/data/employees";
import { motion } from "framer-motion";
import { ArrowLeft, Download, RotateCcw, Check } from "lucide-react";
import { useState } from "react";

const PhotoResult = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const image = location.state?.image as string | undefined;
  const employee = location.state?.employee as Employee | undefined;
  const [saved, setSaved] = useState(false);

  if (!image) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">No photo captured</p>
          <button onClick={() => navigate("/employees")} className="gradient-primary text-primary-foreground px-6 py-2 rounded-xl">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    const link = document.createElement("a");
    link.href = image;
    link.download = `${employee?.employee_name || "photo"}.png`;
    link.click();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    navigate("/camera", { state: { employee } });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 glass border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </motion.button>
          <h1 className="text-xl font-bold font-display text-foreground">Photo Result</h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card rounded-2xl shadow-elevated border border-border overflow-hidden"
        >
          <img
            src={image}
            alt="Captured"
            className="w-full aspect-[4/3] object-cover"
          />
          {employee && (
            <div className="p-4 border-t border-border">
              <p className="font-display font-bold text-foreground">{employee.employee_name}</p>
              <p className="text-sm text-muted-foreground">{employee.department}</p>
            </div>
          )}
        </motion.div>

        <div className="flex gap-3 mt-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            className="flex-1 py-3 gradient-primary text-primary-foreground rounded-xl font-semibold flex items-center justify-center gap-2 shadow-primary"
          >
            {saved ? <Check className="w-5 h-5" /> : <Download className="w-5 h-5" />}
            {saved ? "Saved!" : "Save Photo"}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleReset}
            className="flex-1 py-3 bg-muted text-foreground rounded-xl font-semibold flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Retake
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default PhotoResult;
