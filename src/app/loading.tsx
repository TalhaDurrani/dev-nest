
'use client';

import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-8"
      >
        <div className="relative h-20 w-20">
          <motion.div
            animate={{
              rotate: 360,
              borderRadius: ["20%", "50%", "20%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-0 border-2 border-white/20 rounded-2xl"
          />
          <motion.div
            animate={{
              rotate: -360,
              borderRadius: ["50%", "20%", "50%"],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-2 border-t-2 border-white rounded-full"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] font-bold tracking-tighter">NEST</span>
          </div>
        </div>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          className="h-px bg-gradient-to-r from-transparent via-white to-transparent"
        />
        <p className="text-white/40 text-xs font-bold tracking-[0.3em] uppercase">Syncing Ecosystem</p>
      </motion.div>
    </div>
  );
}
