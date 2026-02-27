import { useRef, useState, useCallback, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Employee } from "@/data/employees";
import { motion } from "framer-motion";
import { ArrowLeft, Camera, RotateCcw, FlipHorizontal } from "lucide-react";

const CameraCapture = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const employee = location.state?.employee as Employee | undefined;
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState("");
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");

  const startCamera = useCallback(async (facing: "user" | "environment") => {
    try {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setError("");
    } catch {
      setError("Camera access denied. Please allow camera permissions.");
    }
  }, [stream]);

  useEffect(() => {
    startCamera(facingMode);
    return () => {
      stream?.getTracks().forEach((t) => t.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFlip = () => {
    const newMode = facingMode === "user" ? "environment" : "user";
    setFacingMode(newMode);
    startCamera(newMode);
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(video, 0, 0);
      const imageData = canvas.toDataURL("image/png");
      stream?.getTracks().forEach((t) => t.stop());
      navigate("/photo-result", { state: { image: imageData, employee } });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 glass border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              stream?.getTracks().forEach((t) => t.stop());
              navigate(-1);
            }}
            className="p-2 rounded-xl hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </motion.button>
          <h1 className="text-xl font-bold font-display text-foreground">
            {employee ? `Photo for ${employee.employee_name}` : "Capture Photo"}
          </h1>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-4">
        {error ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <Camera className="w-10 h-10 text-destructive" />
            </div>
            <p className="text-destructive font-medium mb-4">{error}</p>
            <button
              onClick={() => startCamera(facingMode)}
              className="gradient-primary text-primary-foreground px-6 py-2 rounded-xl flex items-center gap-2 mx-auto"
            >
              <RotateCcw className="w-4 h-4" />
              Retry
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated border border-border bg-foreground/5">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 border-2 border-primary/20 rounded-2xl pointer-events-none" />
              {/* Viewfinder corners */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-lg" />
            </div>

            <div className="flex items-center justify-center gap-6 mt-6">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleFlip}
                className="p-3 rounded-full bg-muted text-foreground"
              >
                <FlipHorizontal className="w-6 h-6" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={capturePhoto}
                className="w-16 h-16 rounded-full gradient-secondary flex items-center justify-center shadow-lg"
              >
                <div className="w-12 h-12 rounded-full border-2 border-secondary-foreground/50" />
              </motion.button>
              <div className="w-12" /> {/* spacer */}
            </div>
          </motion.div>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default CameraCapture;
