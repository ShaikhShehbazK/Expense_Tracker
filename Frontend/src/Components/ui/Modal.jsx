import { motion } from "framer-motion";

const Modal = ({ title, description, children, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40">
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="card w-full max-w-sm p-5"
    >
      <div className="mb-5">
        <h2 className="text-base font-semibold text-heading">{title}</h2>
        {description && (
          <p className="text-sm text-muted mt-1">{description}</p>
        )}
      </div>
      {children}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="sr-only"
          aria-label="Close dialog"
        />
      )}
    </motion.div>
  </div>
);

export default Modal;
