import { useEffect } from "react";
import { CheckCircle2, X, AlertCircle, Info } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, type = "success", onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-chart-5" />,
    error: <AlertCircle className="w-5 h-5 text-destructive" />,
    info: <Info className="w-5 h-5 text-primary" />,
  };

  const backgrounds = {
    success: "bg-chart-5/10 border-chart-5/30",
    error: "bg-destructive/10 border-destructive/30",
    info: "bg-primary/10 border-primary/30",
  };

  return (
    <div className="fixed top-6 right-6 z-50 animate-fade-in-up">
      <div className={`flex items-center gap-3 p-4 pr-12 rounded-xl border-2 ${backgrounds[type]} bg-card shadow-xl backdrop-blur-sm max-w-md`}>
        {icons[type]}
        <p className="flex-1">{message}</p>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-lg hover:bg-muted transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
