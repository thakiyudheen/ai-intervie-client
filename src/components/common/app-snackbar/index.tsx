"use client";

import React, {
  createContext,
  useContext,
  useCallback,
  useState,
  useRef,
  useEffect,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Info, CheckCircle2, XCircle } from "lucide-react";

// ---------------- TYPES ----------------

export type ToastType = "info" | "success" | "error";

export type Toast = {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number; // ms, 0 = sticky
};

// ---------------- CONTEXT ----------------

type SnackbarContextValue = {
  showToast: (toast: Omit<Toast, "id">) => string;
  removeToast: (id: string) => void;
};

const SnackbarContext = createContext<SnackbarContextValue | undefined>(
  undefined
);

const uid = () => Math.random().toString(36).slice(2, 9);

// ---------------- PROVIDER ----------------

export const SnackbarProvider: React.FC<{
  children: React.ReactNode;
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
}> = ({ children, position = "top-right" }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<Record<string, number | undefined>>({});

  const showToast = useCallback((t: Omit<Toast, "id">) => {
    const id = uid();
    const toast: Toast = { id, ...t };
    setToasts((prev) => [toast, ...prev]);

    if (toast.duration && toast.duration > 0) {
      const timer = window.setTimeout(() => {
        setToasts((prev) => prev.filter((x) => x.id !== id));
      }, toast.duration);
      timers.current[id] = timer;
    }

    return id;
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timers.current[id];
    if (timer) window.clearTimeout(timer);
    delete timers.current[id];
  }, []);

  // REQUIRED for global Snackbar.success()
  useEffect(() => {
    registerSnackbar({ showToast, removeToast });
  }, [showToast, removeToast]);

  // cleanup timers on unmount
  useEffect(() => {
    return () => {
      Object.values(timers.current).forEach((t) => t && window.clearTimeout(t));
      timers.current = {};
    };
  }, []);

  return (
    <SnackbarContext.Provider value={{ showToast, removeToast }}>
      {children}
      <ToastViewport
        toasts={toasts}
        removeToast={removeToast}
        position={position}
      />
    </SnackbarContext.Provider>
  );
};

export const useSnackbar = () => {
  const ctx = useContext(SnackbarContext);
  if (!ctx) throw new Error("useSnackbar must be used inside SnackbarProvider");
  return ctx;
};

// ---------------- ICONS ----------------

const Icon = ({ type }: { type: ToastType }) => {
  if (type === "success") return <CheckCircle2 className="w-5 h-5" />;
  if (type === "error") return <XCircle className="w-5 h-5" />;
  return <Info className="w-5 h-5" />;
};

// ---------------- TOAST ITEM ----------------

const ToastItem: React.FC<{ toast: Toast; onRemove: (id: string) => void }> = ({
  toast,
  onRemove,
}) => {
  const { id, type, title, message } = toast;

  const colorClasses =
    type === "success"
      ? "bg-green-50 border-green-200 text-green-800"
      : type === "error"
      ? "bg-red-50 border-red-200 text-red-800"
      : "bg-blue-50 border-blue-200 text-blue-800";

  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.18 }}
      className={`pointer-events-auto w-full max-w-sm ${colorClasses} border rounded-xl shadow-sm p-3 flex gap-3 items-start`}
    >
      <Icon type={type} />

      <div className="flex-1">
        {title && <div className="font-semibold text-sm">{title}</div>}
        <div className="text-sm mt-0.5">{message}</div>
      </div>

      <button
        aria-label="dismiss"
        onClick={() => onRemove(id)}
        className="text-xs opacity-80 hover:opacity-100 rounded px-2 py-1"
      >
        ✕
      </button>
    </motion.div>
  );
};

// ---------------- TOAST VIEWPORT ----------------

const ToastViewport: React.FC<{
  toasts: Toast[];
  removeToast: (id: string) => void;
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
}> = ({ toasts, removeToast, position = "top-right" }) => {
  const pos = {
    "top-right": "top-4 right-4",
    "top-left": "top-4 left-4",
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
  }[position];

  return (
    <div className={`fixed z-50 ${pos} flex flex-col gap-2 items-end`}>
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onRemove={removeToast} />
        ))}
      </AnimatePresence>
    </div>
  );
};

// ---------------- GLOBAL SNACKBAR API ----------------

let snackbarController: SnackbarContextValue | null = null;

export const registerSnackbar = (controller: SnackbarContextValue) => {
  snackbarController = controller;
};

export const Snackbar = {
  show: (t: Omit<Toast, "id">) => {
    if (!snackbarController) return;
    snackbarController.showToast(t);
  },

  success: (message: string, duration = 3000) => {
    Snackbar.show({ type: "success", message, duration });
  },

  error: (message: string, duration = 3000) => {
    Snackbar.show({ type: "error", message, duration });
  },

  info: (message: string, duration = 3000) => {
    Snackbar.show({ type: "info", message, duration });
  },
};
