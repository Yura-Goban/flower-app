import React, { useState } from 'react';
import Sky from './components/Sky';
import Flower from './components/Flower';
import Roots from './components/Roots';
import InputField from './components/InputField';
import './App.css';

function App() {
  const [traits, setTraits] = useState([]);

  const handleAdd = (word) => {
    if (!word || traits.length >= 9) return;
    setTraits(prev => [...prev, { text: word }]);
  };

  return (
    <div className="main-app-container relative min-h-screen flex flex-col items-center overflow-hidden">
      <Sky />
      <Roots traits={traits} />
      <div className="relative z-10 flex flex-col items-center" style={{marginTop:'10px'}}>
        <Flower />
      </div>
      <InputField onAdd={handleAdd} />
    </div>
  );
}

export default App;