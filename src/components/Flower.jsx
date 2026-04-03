import React from 'react';
import { motion } from 'framer-motion';

const Flower = () => {
  const inkColor = "#60a5fa";
  return (
    <motion.div className="relative z-10 flex flex-col items-center" style={{ marginTop: '12px' }}>
      <motion.div
        className="absolute rounded-full"
        style={{
          top: '-20px', width: '90px', height: '90px',
          background: 'radial-gradient(circle, rgba(147,197,253,0.55) 0%, transparent 70%)',
          filter: 'blur(10px)', left: '50%', transform: 'translateX(-50%)',
        }}
        animate={{ scale: [1, 1.22, 1], opacity: [0.45, 0.85, 0.45] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <svg width="190" height="230" viewBox="0 0 190 230"
        style={{ filter: 'drop-shadow(0 0 10px rgba(59,130,246,0.95)) drop-shadow(0 0 26px rgba(147,197,253,0.55))' }}>
        <g transform="translate(95,192)" fill="none" strokeLinecap="round">
          <path d="M-10 0 Q0 13 10 0 L8 24 L-8 24 Z" stroke={inkColor} strokeWidth="2" opacity=".65"/>
          <path d="M-7 9 L7 9 M-4 16 L4 16" stroke={inkColor} strokeWidth="1" opacity=".4"/>
          <path d="M0 0 C-11-26-7-57 0-75 C7-57 11-26 0 0" stroke="#bfdbfe" strokeWidth="2.8"/>
          <path d="M-2-4 C-24-30-18-67-3-83" stroke="#93c5fd" strokeWidth="2.2"/>
          <path d="M2-4 C24-30 18-67 3-83" stroke="#93c5fd" strokeWidth="2.2"/>
          <path d="M-6-2 C-44-16-41-62-20-88" stroke={inkColor} strokeWidth="2"/>
          <path d="M6-2 C44-16 41-62 20-88" stroke={inkColor} strokeWidth="2"/>
          <path d="M-9-1 C-60-6-60-46-36-83" stroke={inkColor} strokeWidth="1.8" opacity=".85"/>
          <path d="M9-1 C60-6 60-46 36-83" stroke={inkColor} strokeWidth="1.8" opacity=".85"/>
          <path d="M-12-3 C-56 9-70-9-74-40" stroke={inkColor} strokeWidth="1.5" opacity=".7"/>
          <path d="M12-3 C56 9 70-9 74-40" stroke={inkColor} strokeWidth="1.5" opacity=".7"/>
          <path d="M-14-1 C-64 16-82 3-84-28" stroke="#3b82f6" strokeWidth="1.2" opacity=".55"/>
          <path d="M14-1 C64 16 82 3 84-28" stroke="#3b82f6" strokeWidth="1.2" opacity=".55"/>
          <path d="M-11 1 C-54 22-72 14-77-14" stroke="#3b82f6" strokeWidth="1" opacity=".45"/>
          <path d="M11 1 C54 22 72 14 77-14" stroke="#3b82f6" strokeWidth="1" opacity=".45"/>
          <path d="M0-75 C-5-98-8-116 0-133" stroke="#93c5fd" strokeWidth="1.6" opacity=".8"/>
          <path d="M-3-78 C-11-102-8-118 0-133" stroke="#bfdbfe" strokeWidth="1" opacity=".5"/>
          <path d="M3-78 C11-102 8-118 0-133" stroke="#bfdbfe" strokeWidth="1" opacity=".5"/>
          <path d="M0-133 C-2-148 0-157 0-162" stroke="#dbeafe" strokeWidth=".9" opacity=".4"/>
        </g>
      </svg>
    </motion.div>
  );
};

export default Flower;