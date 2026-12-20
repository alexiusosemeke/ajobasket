import { useEffect } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  CheckmarkCircle02Icon,
  AlertCircleIcon,
} from "@hugeicons/core-free-icons";

export function SwipeToast({ toast, onClose }) {
  const dragY = useMotionValue(0);
  const fuseScale = useMotionValue(1);
  const reduceMotion = useReducedMotion();
  const isError = toast.tone === "error";

  useEffect(() => {
    const duration = toast.duration ?? 4200;

    fuseScale.set(1);

    const controls = animate(fuseScale, 0, {
      duration: duration / 1000,
      ease: "linear",
    });

    const timer = window.setTimeout(onClose, duration);

    return () => {
      controls.stop();
      window.clearTimeout(timer);
    };
  }, [fuseScale, onClose, toast.duration, toast.id]);

  return (
    <motion.aside
      animate={{ opacity: 1, y: 0, scale: 1 }}
      aria-live={isError ? "assertive" : "polite"}
      className={`auth-toast${isError ? " is-error" : " is-success"}`}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.08, bottom: 0.18 }}
      dragMomentum={false}
      initial={reduceMotion ? false : { opacity: 0, y: -24, scale: 0.98 }}
      onDragEnd={(_, info) => {
        if (info.offset.y < -55 || Math.abs(info.velocity.y) > 650) onClose();
        else animate(dragY, 0, { type: "spring", stiffness: 420, damping: 32 });
      }}
      onDrag={(_, info) => dragY.set(info.offset.y)}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
      role={isError ? "alert" : "status"}
      style={{ y: dragY, touchAction: "pan-x" }}
      tabIndex={-1}
    >
      <span className="auth-toast-icon" aria-hidden="true">
        <HugeiconsIcon
          icon={isError ? AlertCircleIcon : CheckmarkCircle02Icon}
          size={22}
        />
      </span>
      <span className="auth-toast-copy">
        <strong>{toast.title}</strong>
        {toast.description && <span>{toast.description}</span>}
      </span>
      <button
        aria-label="Dismiss notification"
        className="auth-toast-close"
        onClick={onClose}
        type="button"
      >
        <HugeiconsIcon icon={Cancel01Icon} size={18} />
      </button>
      <motion.span
        className="auth-toast-fuse"
        style={{ scaleX: fuseScale, transformOrigin: "left" }}
      />
    </motion.aside>
  );
}
