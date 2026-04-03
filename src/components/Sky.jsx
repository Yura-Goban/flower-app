import React from 'react';
import { motion } from 'framer-motion';

const Sky = () => {
  const inkColor = "#60a5fa";

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Полярне сяйво (Aurora) */}
      <motion.div 
        className="absolute top-0 left-0 w-full h-64 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at 50% -20%, rgba(59, 130, 246, 0.4) 0%, transparent 70%)',
          filter: 'blur(30px)'
        }}
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Сузір'я в правому верхньому куті */}
      <svg width="200" height="150" viewBox="0 0 200 150" className="absolute top-10 right-10 opacity-80 glow-effect">
        {/* Зірки */}
        <circle cx="30" cy="30" r="2" fill="#fff" />
        <circle cx="70" cy="60" r="2" fill="#fff" />
        <circle cx="110" cy="50" r="2" fill="#fff" />
        <circle cx="150" cy="80" r="2" fill="#fff" />
        <circle cx="180" cy="40" r="2" fill="#fff" />
        <circle cx="130" cy="20" r="2" fill="#fff" />
        
        {/* Лінії з'єднання */}
        <path d="M30 30 L70 60 L110 50 L150 80 L180 40" stroke={inkColor} strokeWidth="1" fill="none" opacity="0.5" strokeDasharray="3,3"/>
        <path d="M110 50 L130 20 L180 40" stroke={inkColor} strokeWidth="1" fill="none" opacity="0.5" strokeDasharray="3,3"/>
      </svg>
    </div>
  );
};

export default Sky;