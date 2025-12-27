import { motion } from 'framer-motion';
import { AuroraBackground } from './ui/aurora-background';

const SlideWrapper = ({ children, className = "" }) => {
  return (
    <AuroraBackground className="bg-slate-900">
      <motion.div
        initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -50, filter: "blur(10px)" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`w-full h-full flex flex-col items-center justify-center p-12 relative z-10 ${className}`}
      >
        {children}
      </motion.div>
    </AuroraBackground>
  );
};

export default SlideWrapper;
