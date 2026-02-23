import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AdaptiveFlowFullscreen from '../pages/AdaptiveFlowFullscreen';

const ChatFlowOverlay = ({ isOpen, goalText, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] bg-[#F8FAFC]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <AdaptiveFlowFullscreen
            onClose={onClose}
            initialGoal={goalText || undefined}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ChatFlowOverlay;
