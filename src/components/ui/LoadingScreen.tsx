import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Cpu, ShieldCheck, Database } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const steps = [
  { icon: <Cpu />, text: "INITIALIZING CORE SYSTEMS..." },
  { icon: <ShieldCheck />, text: "ESTABLISHING SECURE PROTOCOLS..." },
  { icon: <Database />, text: "SYNCHRONIZING GLOBAL REGISTRY..." },
  { icon: <Rocket />, text: "READY FOR LAUNCH." }
];

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 700);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [currentStep, onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-darker flex flex-col items-center justify-center p-6 text-center">
      <div className="relative mb-12">
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-32 h-32 rounded-full border-2 border-primary/20 border-t-primary shadow-[0_0_30px_rgba(139,92,246,0.3)]"
        />
        <div className="absolute inset-0 flex items-center justify-center text-primary">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.5, rotate: 45 }}
              transition={{ duration: 0.3 }}
            >
              {steps[currentStep].icon}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="max-w-md w-full">
        <motion.div 
          className="h-1 bg-white/10 rounded-full mb-6 overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
        >
          <motion.div 
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.p
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="font-mono text-sm tracking-[0.2em] text-primary/80 uppercase font-bold"
          >
            {steps[currentStep].text}
          </motion.p>
        </AnimatePresence>
      </div>
      
      <div className="absolute bottom-12 text-slate-700 font-mono text-[10px] tracking-widest uppercase">
        © SYNAPSE.SYSTEMS v2.4.0-STABLE
      </div>
    </div>
  );
};

export default LoadingScreen;
