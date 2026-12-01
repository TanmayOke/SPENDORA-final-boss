import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { removeToast } from '../../features/ui/uiSlice';

const TONE_MAP = {
  success: {
    icon: CheckCircle2,
    classes: 'bg-surface-container border-primary/40 text-on-surface',
    iconColor: 'text-primary',
  },
  error: {
    icon: AlertCircle,
    classes: 'bg-surface-container border-rose/40 text-on-surface',
    iconColor: 'text-rose',
  },
  info: {
    icon: Info,
    classes: 'bg-surface-container border-secondary/40 text-on-surface',
    iconColor: 'text-secondary',
  },
};

function ToastItem({ toast, onDismiss }) {
  const tone = TONE_MAP[toast.type] || TONE_MAP.info;
  const Icon = tone.icon;

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 3500);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.96 }}
      transition={{ duration: 0.2 }}
      role="status"
      className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border shadow-popover backdrop-blur-xl max-w-sm ${tone.classes}`}
    >
      <Icon className={`w-4 h-4 shrink-0 ${tone.iconColor}`} />
      <p className="font-body text-body-md flex-1">{toast.message}</p>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="p-1 rounded-lg text-outline hover:text-on-surface transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
}

export default function ToastContainer() {
  const dispatch = useDispatch();
  const toasts = useSelector((state) => state.ui.toasts);

  return (
    <div
      aria-live="polite"
      className="fixed bottom-24 md:bottom-6 right-4 md:right-6 z-[60] flex flex-col gap-2 pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onDismiss={(id) => dispatch(removeToast(id))}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
