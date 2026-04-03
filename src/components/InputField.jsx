import React, { useState } from 'react';

const InputField = ({ onAdd }) => {
  const [val, setVal] = useState('');

  const handleAdd = () => {
    if (val.trim()) { onAdd(val); setVal(''); }
  };

  return (
    <div className="relative z-20 text-center mt-[-30px]">
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
        <input
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="Яка вона сьогодні?.."
          className="pen-input"
        />
        <span style={{ color: '#93c5fd', fontSize: '1.6rem' }}>♡</span>
      </div>
      <button className="truth-btn" onClick={handleAdd} style={{ display: 'block', margin: '10px auto 0' }}>
        Натисни, щоб почути правду
      </button>
    </div>
  );
};

export default InputField;