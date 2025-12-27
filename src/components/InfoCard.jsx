import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { useModal } from './ModalProvider';

export function InfoCard({ modal, className, children, onClick, ...motionProps }) {
  const { open } = useModal();

  const handleOpen = () => {
    if (modal) open(modal);
    onClick?.();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      className={cn(
        'cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-primary/70 focus:ring-offset-0',
        className
      )}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}

